#!/usr/bin/env python3
"""ESL tool v0.1.0 - find a BLE shelf label and dump its interface (read-only).

  pip install bleak
  python esl_tool.py scan              # list nearby BLE devices
  python esl_tool.py inspect ADDRESS   # list services and characteristics
"""
import argparse
import asyncio
import json

from bleak import BleakClient, BleakScanner


async def scan(seconds):
    found = await BleakScanner.discover(timeout=seconds, return_adv=True)
    for dev, adv in sorted(found.values(), key=lambda x: x[1].rssi, reverse=True):
        print(f"{adv.rssi:>4} dBm  {dev.address}  {adv.local_name or dev.name or '(no name)'}")
        for company, data in adv.manufacturer_data.items():
            print(f"          manufacturer 0x{company:04X}: {data.hex()}")
        for uuid, data in adv.service_data.items():
            print(f"          service data {uuid}: {data.hex()}")
        for uuid in adv.service_uuids:
            print(f"          service {uuid}")


async def inspect(address):
    report = {"address": address, "services": []}
    async with BleakClient(address, timeout=30) as client:
        for service in client.services:
            chars = []
            for c in service.characteristics:
                item = {"uuid": c.uuid, "properties": c.properties}
                if "read" in c.properties:
                    try:
                        item["value"] = bytes(await client.read_gatt_char(c)).hex()
                    except Exception as e:
                        item["error"] = str(e)
                chars.append(item)
            report["services"].append({"uuid": service.uuid, "characteristics": chars})
    text = json.dumps(report, indent=2)
    print(text)
    with open("label_report.json", "w", encoding="utf-8") as f:
        f.write(text)
    print("\nSaved to label_report.json")


def main():
    p = argparse.ArgumentParser(description="ESL tool v0.1.0")
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("scan").add_argument("--seconds", type=float, default=15)
    sub.add_parser("inspect").add_argument("address")
    a = p.parse_args()
    asyncio.run(scan(a.seconds) if a.cmd == "scan" else inspect(a.address))


if __name__ == "__main__":
    main()
