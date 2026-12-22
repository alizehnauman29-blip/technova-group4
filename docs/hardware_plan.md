# Hardware Plan

**TechNova Secure Solutions: Digital Office in a Box (Lab 14, Module 1)**

Name: Warda Fatima | Roll No.: 025173/BECS/F26 | Date: 20 December 2026

## 1. Lab PC Specifications

The specifications were obtained from the Performance tab of Task Manager. The motherboard details were obtained with the following PowerShell command:

```powershell
Get-CimInstance Win32_BaseBoard | Select-Object Manufacturer,Product
```

| Item | Specification |
|------|---------------|
| CPU | AMD Ryzen 5 4500U with Radeon Graphics; 6 cores, 6 logical processors; base speed 2.38 GHz; L1 384 KB, L2 3.0 MB, L3 8.0 MB; virtualization enabled |
| RAM | 16.0 GB DDR4, 3200 MT/s (15.3 GB usable); SODIMM; 1 of 2 slots used |
| Storage | NVMe SSD, 239 GB (model NV33525GBY3G1-S); system disk (C:) |
| Motherboard | Manufacturer: HP; Product: 8830 |
| Graphics | Integrated AMD Radeon Graphics |

## 2. Component Selection

Two configurations were planned: a standard staff workstation and a small office server. Each configuration was kept within its budget. All prices are in Pakistani rupees (PKR).

### 2.1 Staff Workstation (Budget: PKR 120,000)

| Component | Your choice | Reason | Approximate price (PKR) |
|-----------|-------------|--------|-------------------------|
| CPU | Intel Core i3-12100 (boxed) | Quad-core, 8-thread processor (3.3 GHz base, up to 4.3 GHz) with integrated Intel UHD 730 graphics. A discrete graphics card is therefore not required, and the boxed unit includes a cooler. Performance is sufficient for office applications, web browsing and email. | 27,999 |
| Motherboard | Gigabyte H610M-H V3 (LGA1700, DDR4, micro-ATX) | Low-cost board supporting 12th-generation Intel processors. DDR4 support reduces memory cost, an M.2 NVMe slot is provided, and the micro-ATX form factor suits compact office cases. | 24,225 |
| RAM | Crucial 16 GB DDR4-3200 (1 x 16 GB) | 16 GB meets the needs of multitasking in office use. A single module leaves the second slot free for future expansion. Single-channel operation slightly reduces integrated graphics performance, which is acceptable for this workload. | 25,990 |
| Storage | Lexar NM620 512 GB M.2 NVMe SSD | NVMe storage gives fast start-up and application loading. 512 GB is adequate because shared files are stored on the server. | 23,000 |
| Power supply | Corsair VS550 (550 W) | The system has a low power draw without a graphics card, so 550 W provides a wide safety margin. The unit carries a three-year warranty. | 7,300 |
| **Total** | | | **108,514** |
| Remaining | | Reserved for a basic case and peripherals. | 11,486 |

### 2.2 Small Server (Budget: PKR 300,000)

The server will host the company website, provide shared folders for the Staff, Developers and Guests groups, and run containerised services. The selected operating system is Ubuntu Server (LTS), which is free, receives long-term security updates, and matches the environment used in Module 4.

| Component | Your choice | Reason | Approximate price (PKR) |
|-----------|-------------|--------|-------------------------|
| CPU | Intel Core i5-12400 (tray) | Six cores and twelve threads, 65 W, 18 MB cache. Capable of running the web server, file shares and multiple containers concurrently. The non-F model retains integrated graphics for local administration without a graphics card. | 50,999 |
| CPU cooler | DeepCool AG400 | Tray processors are supplied without a cooler. This single-tower cooler (four heat pipes, rated up to 220 W) is suitable for continuous operation. | 6,999 |
| Motherboard | ASUS PRIME B660M-A D4 (LGA1700, DDR4) | Four memory slots allow future expansion. Intel gigabit Ethernet is preferred for server reliability. M.2 and SATA ports support both storage devices. | 50,030 |
| RAM | 2 x Crucial 16 GB DDR4-3200 (32 GB) | A matched pair operates in dual-channel mode and provides sufficient memory for containers and virtual machines. ECC memory was excluded on cost grounds; this is recorded as a limitation. | 51,980 |
| Storage (system) | Lexar NM620 1 TB M.2 NVMe SSD | Hosts the operating system, website, container images and shared folders, with fast response under concurrent access. | 37,990 |
| Storage (backup) | Seagate BarraCuda 2 TB HDD | Low-cost, high-capacity disk for scheduled backups. A separate drive prevents a single disk failure from causing total data loss. | 23,137 |
| Power supply | Corsair CX550 (550 W, 80 PLUS Bronze) | Selected for higher efficiency and reliability under 24-hour operation. | 14,290 |
| **Total** | | | **235,425** |
| Remaining | | Reserved for a case, a UPS, and an optional second NVMe drive for mirroring. | 64,575 |

### 2.3 Price Sources

Prices were taken from Pakistani retailer listings (accessed through qeemat.com.pk and the retailer pages) in December 2026. Prices fluctuate frequently and should be verified with the retailer before purchase.

| Component | Retailer |
|-----------|----------|
| Core i3-12100 (boxed) | PakByte |
| Gigabyte H610M-H V3 | TechMatched |
| Crucial 16 GB DDR4-3200 | PakByte |
| Lexar NM620 512 GB | Techarc |
| Corsair VS550 | w11stop.com |
| Core i5-12400 (tray) | JunaidTech |
| DeepCool AG400 | RB Tech & Games |
| ASUS PRIME B660M-A D4 | w11stop.com |
| Lexar NM620 1 TB | PakByte |
| Seagate BarraCuda 2 TB | iShopping.pk |
| Corsair CX550 | eezepc |

## 3. Operating System Plan for Developers

**Selected option:** Windows 11 with an Ubuntu Linux virtual machine (VirtualBox).

Developers require Windows for office applications, communication tools, VS Code and Git, and this keeps their systems consistent with staff workstations. They also require Linux to match the Ubuntu server and to complete Module 4 (Linux commands, Docker and nginx). A virtual machine provides both environments without altering disk partitions, and snapshots allow quick recovery from configuration errors. Dual boot was rejected because it requires restarting to switch systems and increases administrative effort across 25 machines.

**Risk:** Windows and the virtual machine share the same RAM and CPU, so performance may degrade on a 16 GB system, and the virtual machine cannot start if virtualization is disabled in the BIOS. **Mitigation:** install a second 16 GB module in developer PCs (approximately PKR 26,000 additional per PC) and verify the virtualization setting on each new machine.

**Alternatives considered:**

- Windows only: simple to manage, but offers no native Linux environment.
- Linux only: well suited to development, but some office and company software requires Windows.
- Dual boot: full native performance, but partitioning and bootloader errors may leave a system unbootable.
