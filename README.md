# TechNova Secure Solutions - Digital Office in a Box

Group 4, Computer Workshop, International Islamic University Islamabad (Lab 14)

## Members and modules
| Member | Roll number | Work |
|--------|-------------|------|
| Alizeh Nauman | 024661/BECS/F26 | Setup (GitHub repository), Module 2 (network design) |
| Warda Fatima | 025173/BECS/F26 | Module 1 (hardware and OS plan), Module 5 (login log) |
| Dur-e-shewar Khalid | 024572/BECS/F26 | Module 3 (company website) |
| Quratulain Sarwar | 025135/BECS/F26 | Module 4 (Linux server) |
| Fatima Malik | 025159/BECS/F26 | Module 6 (securing the office) |

Module 7 (the LaTeX report) was compiled by the whole group.

## How to open or run each part
- **docs/hardware_plan.md** (Module 1): open it on GitHub. It shows the hardware tables and the OS plan.
- **network/ip_plan.md and network/office.pkt** (Module 2): read the VLSM table in `ip_plan.md`. Open `office.pkt` in Cisco Packet Tracer and use `ping` on PC0 to test the network.
- **web/** (Module 3): download the folder and double-click `index.html` to open the website in a browser. Keep `style.css` and `script.js` next to it.
- **linux/** (Module 4): on the Ubuntu or Kali machine run `chmod +x server_report.sh` and then `./server_report.sh`. The commands used are in `commands.txt`.
- **python/** (Module 5): open `log_analysis.ipynb` in Jupyter or Google Colab and run all cells. It reads `auth_log.csv` and writes `suspicious_ips.txt` and `block_ips.bat`.
- **security/evidence.md** (Module 6): the security checklist with commands and screenshots. Run `block_ips.bat` as Administrator to add the firewall rule.
- **report/** (Module 7): `report.tex` is the source. Compile it in Overleaf, or open `report.pdf`.
- **screenshots/**: the pictures used as evidence for every module.

## Folders
docs, network, web, linux, python, security, report, screenshots
