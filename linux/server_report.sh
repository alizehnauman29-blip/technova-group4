#!/bin/bash
echo "TECHNOVA SERVER REPORT"

echo "Current Date:"
date

echo "Hostname:"
hostname

echo "Disk Usage:"
df -h /

echo "TechNova Directory:"
ls -l /srv/technova
