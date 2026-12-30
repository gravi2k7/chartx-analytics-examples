import json
import os
import sys
from chartx_analytics import ChartX

route = sys.argv[1] if len(sys.argv) > 1 else "indicators/batch"
with open("samples.json") as f:
    payload = json.load(f)[route]
print(ChartX(os.environ["CHARTX_KEY"]).calculate(route, payload))
