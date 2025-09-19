#!/bin/sh
# wait-for-it.sh: wait for a service to be ready
# Usage: ./wait-for-it.sh host:port [-t timeout]

HOSTPORT=$1
TIMEOUT=${2:-30}  # default timeout 30 seconds

HOST=$(echo $HOSTPORT | cut -d: -f1)
PORT=$(echo $HOSTPORT | cut -d: -f2)

echo "Waiting for $HOST:$PORT ..."
for i in $(seq 1 $TIMEOUT); do
  nc -z $HOST $PORT >/dev/null 2>&1
  if [ $? -eq 0 ]; then
    echo "$HOST:$PORT is up!"
    exit 0
  fi
  sleep 1
done

echo "Timeout waiting for $HOST:$PORT"
exit 1