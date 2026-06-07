#!/bin/bash
set -euxo pipefail
exec > /var/log/userdata.log 2>&1

echo "=== health-app setup: $(date) ==="

dnf update -y
dnf install -y python3.11 python3.11-pip git postgresql15 amazon-ssm-agent

systemctl enable amazon-ssm-agent
systemctl start amazon-ssm-agent

git clone ${repo_url} /app
cd /app/backend

python3.11 -m pip install --upgrade pip
python3.11 -m pip install -r requirements.txt

cat > /app/backend/.env << ENVEOF
DATABASE_URL=${database_url}
SECRET_KEY=${secret_key}
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
ENVIRONMENT=${environment}
ENVEOF
chown ec2-user:ec2-user /app/backend/.env
chmod 600 /app/backend/.env

cd /app/backend
python3.11 -m alembic upgrade head

cat > /etc/systemd/system/health-app.service << SVCEOF
[Unit]
Description=Health App API
After=network.target

[Service]
User=ec2-user
WorkingDirectory=/app/backend
ExecStart=/usr/local/bin/uvicorn app.main:app --host 0.0.0.0 --port 8080
Restart=always
RestartSec=5
EnvironmentFile=/app/backend/.env
StandardOutput=journal
StandardError=journal

[Install]
WantedBy=multi-user.target
SVCEOF

systemctl daemon-reload
systemctl enable health-app
systemctl start health-app

sleep 15
if curl -sf http://localhost:8080/health; then
  echo "=== SUCCESS: $(date) ==="
else
  echo "=== FAILED: $(date) ==="
  journalctl -u health-app --no-pager -n 50
  exit 1
fi
