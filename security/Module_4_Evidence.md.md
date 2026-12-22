# TechNova – Module 4: Linux Server and Containers
## Project Completion and Evidence Report

**Project:** TechNova  
**Module:** 4 – Linux Server and Containers  
**Environment:** Kali Linux running in a VirtualBox virtual machine  
**Web server:** Nginx 1.30.6  
**Report format:** Markdown (`.md`) – opens in Visual Studio Code and other text/Markdown editors

---

## 1. Introduction

This report documents the practical work completed for the TechNova Module 4 lab. The work covered Linux directory organisation, user/group access control, a Bash server-report script, and hosting the TechNova website using Nginx.

The screenshots are stored in the `TechNova_Module_4_Evidence/Screenshots` folder. The image links below are relative links, so they work when the report and screenshot folder remain together in this project.

## 2. Working environment

- Kali Linux was used as the Linux server environment.
- The project working directory was `~/TechNova`.
- Nginx version `1.30.6` was installed.
- The website was tested from the Kali VM using `http://127.0.0.1/index.html`.

**Evidence:** [Kali Linux environment](TechNova_Module_4_Evidence/Screenshots/01_Kali_Linux_Environment.webp)

## 3. Linux directory structure

The TechNova server directories were organised under `/srv/technova`:

```text
/srv/technova/
├── staff/
├── dev/
└── guest/
```

These directories separate staff, development, and guest access areas.

**Evidence:** [Office directories](TechNova_Module_4_Evidence/Screenshots/02_Office_Directories.webp)

## 4. Groups, users, ownership, and permissions

The lab setup used these groups and users:

| Group | User | Directory |
|---|---|---|
| `staff_group` | `staffuser` | `/srv/technova/staff` |
| `dev_group` | `devuser` | `/srv/technova/dev` |
| `guest_group` | `guestuser` | `/srv/technova/guest` |

Directory ownership and permissions were configured as follows:

```bash
sudo chown staffuser:staff_group /srv/technova/staff
sudo chown devuser:dev_group /srv/technova/dev
sudo chown root:guest_group /srv/technova/guest

sudo chmod 2770 /srv/technova/staff
sudo chmod 2770 /srv/technova/dev
sudo chmod 2750 /srv/technova/guest
```

The setgid bit (`2` at the start of each mode) makes new items inherit the directory's group. The staff and development directories allow their owner and group full access. The guest directory allows the owner and group to read and access it, but not to write.

The following checks were used to test access:

```bash
sudo -u staffuser touch /srv/technova/staff/test.txt
sudo -u devuser touch /srv/technova/dev/test.txt
sudo -u guestuser ls /srv/technova/guest
sudo -u guestuser ls /srv/technova/staff
sudo -u guestuser touch /srv/technova/guest/test.txt
```

The last two commands are expected to be denied for the guest user under the configured permissions.

**Evidence:** [Folder permissions](TechNova_Module_4_Evidence/Screenshots/03_Folder_Permissions.webp)

**Additional evidence recommended before submission:** capture the output of these commands to show the group and user records clearly:

```bash
getent group staff_group dev_group guest_group
id staffuser
id devuser
id guestuser
```

## 5. Bash server report script

A Bash script was created at:

```text
~/TechNova/linux/server_report.sh
```

Script content:

```bash
#!/bin/bash
echo "================================"
echo "       TechNova Server Report"
echo "================================"
echo "Date:"
date
echo ""
echo "Hostname:"
hostname
echo ""
echo "Disk Usage:"
df -h /
echo ""
echo "TechNova Directory Listing:"
ls -l /srv/technova
echo "================================"
echo "       Report Completed"
echo "================================"
```

The script was made executable and run using:

```bash
chmod +x linux/server_report.sh
./linux/server_report.sh
```

Its output was also saved to a text file:

```bash
./linux/server_report.sh > linux/report_output.txt
cat linux/report_output.txt
```

**Evidence:** [Server report script and output](TechNova_Module_4_Evidence/Screenshots/04_Server_Report_Script_and_Output.webp)

## 6. Nginx installation and service

Nginx was installed and its version was checked:

```bash
nginx -v
apt policy nginx
```

The installed version shown during the lab was `1.30.6`.

Apache was stopped so it would not conflict with Nginx on port 80. Nginx was then started and checked. The local website response was tested with:

```bash
curl -I http://127.0.0.1
```

The observed response was `HTTP/1.1 200 OK`, indicating that the web server returned a successful response.

**Evidence:**
- [Nginx installed and running](TechNova_Module_4_Evidence/Screenshots/05_Nginx_Installed_and_Running.webp)
- [Apache stopped and Nginx running](TechNova_Module_4_Evidence/Screenshots/07_Apache_Stopped_Nginx_Running.webp)

## 7. Website deployment

The TechNova website files were copied from the project directory to the Nginx web root, `/var/www/html/`. The HTML page was deployed as `index.html`, along with its stylesheet and JavaScript file.

Commands used:

```bash
sudo cp Index.html /var/www/html/index.html
sudo cp style.css /var/www/html/
sudo cp script.js /var/www/html/
```

The stylesheet initially returned a forbidden response because of file permissions. The web-root and website file permissions were corrected:

```bash
sudo chmod 755 /var/www/html
sudo chmod 644 /var/www/html/index.html /var/www/html/style.css /var/www/html/script.js
```

The stylesheet was then checked:

```bash
curl -I http://127.0.0.1/style.css
```

The website was opened in Firefox inside Kali at:

```text
http://127.0.0.1/index.html
```

**Evidence:**
- [Website files copied and Nginx configuration](TechNova_Module_4_Evidence/Screenshots/06_Website_Copied_and_Nginx_Config.webp)
- [CSS access confirmed](TechNova_Module_4_Evidence/Screenshots/08_CSS_Access_Confirmed.webp)
- [TechNova website running in Kali Firefox](TechNova_Module_4_Evidence/Screenshots/09_TechNova_Website_Running_in_Kali_Firefox.webp)

## 8. Project files and evidence

The evidence folder contains screenshots of the environment, directory setup, permissions, script, Nginx service, website deployment, and browser test.

The `Website_Files` folder contains the stylesheet and JavaScript file used by the website. The HTML page was deployed in the Kali VM at `/var/www/html/index.html`; it is not included in this evidence bundle unless separately added.

## 9. Conclusion

The practical work documented here demonstrates Linux directory organisation, permission configuration, execution of a Bash reporting script, and deployment/testing of a website using Nginx. The screenshots provide visual evidence of the main stages completed.

Before final submission, add the requested user/group verification screenshot and include the original `Index.html` in `Website_Files` if the instructor expects the complete website source code in the submitted folder.

---

**How to open this report:** Open `TechNova_Module_4_Report.md` in Visual Studio Code. To view screenshots, click the links in the report preview, or open the `Screenshots` folder directly. In VS Code, use `Ctrl+Shift+V` to open the Markdown preview.
