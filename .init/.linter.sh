#!/bin/bash
cd /home/kavia/workspace/code-generation/travel-expense-tracker-128560-128569/trip_tracker_frontend
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

