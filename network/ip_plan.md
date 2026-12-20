# IP Plan - TechNova Secure Solutions

Network block: 192.168.20.0/24 (split with VLSM)

## Subnets

| Department | Network | Mask | Usable hosts | Broadcast | Gateway |
|------------|---------|------|--------------|-----------|---------|
| Staff (/26) | 192.168.20.0 | 255.255.255.192 | .1 - .62 | .63 | 192.168.20.1 |
| Developers (/27) | 192.168.20.64 | 255.255.255.224 | .65 - .94 | .95 | 192.168.20.65 |
| Guests (/28) | 192.168.20.96 | 255.255.255.240 | .97 - .110 | .111 | 192.168.20.97 |

## Developers network devices

| Device | IP address | Mask | Gateway |
|--------|-----------|------|---------|
| PC0 | 192.168.20.66 | 255.255.255.224 | 192.168.20.65 |
| PC1 | 192.168.20.67 | 255.255.255.224 | 192.168.20.65 |
| PC2 | 192.168.20.68 | 255.255.255.224 | 192.168.20.65 |
| Server0 | 192.168.20.69 | 255.255.255.224 | 192.168.20.65 |

## Why this plan
The biggest group (Staff) gets the biggest block, and the smallest group (Guests) gets the smallest block. This wastes the fewest addresses.

## Cable type
Straight-through cables, because each cable joins an end device (PC or server) to a switch.

## Topology
Star topology. Every device connects to one central switch.
- Advantage: if one cable breaks, only that one device loses connection.
- Disadvantage: if the switch fails, the whole network goes down.
