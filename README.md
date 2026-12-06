WINTOOLS – Windows Maintenance Tools

Tagline: CLEAN | OPTIMIZE | PROTECT

WINTOOLS is a Windows maintenance application designed to help users maintain, monitor and optimize their Windows computers through a simple, professional desktop interface.

The project aims to support Windows 10 and Windows 11.

1. Project Overview

WINTOOLS is being developed as a desktop application with a terminal-inspired interface.

The long-term goal is to provide users with useful Windows maintenance operations, including temporary file cleanup, DNS flushing, memory information, disk-space checks and network diagnostics.

The application should support both offline and online operation.

2. Technologies

Currently used

* React.js – Frontend interface
* Vite – Development server and build tool
* HTML – Application structure
* CSS – Styling and layout
* JavaScript – Application logic

Planned technologies

* Electron – Desktop application framework
* Node.js – Local backend operations
* PowerShell – Windows maintenance commands
* Windows system APIs – Access to system information and supported operations

3. Current Project Structure

The current frontend contains:

WINTOOLS/
│
├── public/
│   └── (Static assets and logo images)
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md

This is the expected structure; check the actual project folder for any additional files.

4. Current Development Progress

The following frontend components have been developed:

* [x]	Main application layout
* [x]	Dark terminal-inspired interface
* [x]	WINTOOLS header and branding
* [x]	Header section spacing
* [x]	Main operations menu
* [x]	Eight maintenance menu options
* [x]	Menu hover effects and animations
* [x]	Main Windows logo panel
* [x]	System status panel
* [x]	Footer layout
* [ ]	Final header logo image integration
* [ ]	Final system status panel positioning
* [ ]	Dynamic Windows version detection
* [ ]	Dynamic Windows username detection
* [ ]	Live system date and time

Important: The current interface is primarily a frontend design. The maintenance operations are not yet connected to actual Windows system commands.

5. Main Application Features

The planned main menu contains eight options:

No.	Operation	Purpose
1	Clear Temporary Files	Remove eligible temporary files safely
2	Clean Windows Temp	Clean eligible Windows temporary files
3	Flush DNS Cache	Clear the Windows DNS resolver cache
4	Show System Memory	Display memory information
5	Check Disk Space	Display available and used storage
6	Run Network Diagnostics	Check network connectivity and configuration
7	System Information	Display computer and operating system details
8	Exit	Close the application safely

6. Important Development Requirements

The next developer should follow these requirements:

A. Real functionality

The maintenance options must perform real operations on Windows, not just display messages or simulate progress.

B. Electron integration

Integrate Electron with the existing React/Vite frontend.

Keep privileged operations in the Electron main process or a controlled backend. Do not expose unrestricted Node.js or shell access to the renderer.

C. Administrator permissions

Some Windows maintenance operations may require administrator privileges.

Request elevation only when necessary and explain why it is needed.

D. Safety

* Do not delete important system files.
* Use safe file-cleaning procedures.
* Handle locked files and permission errors.
* Display accurate operation results.
* Ask for confirmation before potentially destructive operations.

E. Offline and online modes

Users should be able to choose between:

Offline Mode

* Local temporary-file cleanup
* DNS cache flushing
* System information
* Memory information
* Disk-space checks

Online Mode

* Offline features plus internet-dependent network diagnostics
* Online updates and other future internet-dependent features

7. Dynamic Header Information

The header must eventually display:

1. Actual installed Windows version (Windows 10 or Windows 11).
2. Actual Windows account username.
3. Accurate system date and time, updated automatically.
4. WINTOOLS logo image.

Do not hardcode the Windows version or username. Obtain system information through the Electron main process using a secure communication bridge.

8. Running the Current Frontend

Open the project folder in VS Code or a terminal.

Install the dependencies:

npm install

Start the Vite development server:

npm run dev

Open the local address displayed in the terminal.

Check package.json if the project uses different scripts.

9. Development Roadmap

Recommended order of work:

1. Finish the existing frontend design.
2. Integrate the actual WINTOOLS logo image.
3. Correct the system status panel positioning.
4. Implement dynamic system information.
5. Set up Electron.
6. Connect Electron to the React frontend.
7. Build secure Windows maintenance operations.
8. Implement offline and online modes.
9. Add error handling, progress reporting and confirmations.
10. Test on Windows 10 and Windows 11.
11. Package the application as a Windows .exe.

10. Instructions for the Next Developer

Please read before making changes.

* Continue from the existing project. Do not start a new project.
* Preserve the existing WINTOOLS design and branding.
* Do not unnecessarily replace App.jsx, App.css or other existing files.
* Make changes carefully and test after each major change.
* Prioritize real Windows functionality over decorative interface features.
* Keep the application beginner-friendly and easy to navigate.
* Do not claim an operation succeeded unless the actual Windows operation confirms success.

11. Project Vision

WINTOOLS aims to become a reliable Windows maintenance utility that combines a professional interface with practical system-management tools.

WINTOOLS

CLEAN | OPTIMIZE | PROTECT

Safe. Reliable. Built for Windows.
