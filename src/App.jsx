import './App.css';
function App() {
  return (
    <div className="app-container">

      <header className="app-header">
      <div className="header-logo">
      {/*WINTOOLS logo will go here */}
      </div>

      <div className="header-brand">
      <h1>
        <span className="brand-win">WIN</span>
        <span className="brand-tools">TOOLS</span>
      </h1>
      <p>Windows Maintenance Tools</p>
      <span>Clean | Optimize | Protect</span>
      </div>
    
      <div className="header-system">
        <p>Windows 11</p>
        <p>This PC</p>
        <p>System Date & Time</p>
      </div>
      </header>

      <main className="terminal">
      <div className="terminal-header">
      <span>WINTOOLS SYSTEM CONSOLE</span>
      <span className="status">ONLINE</span>
      </div>

    
      <div className="terminal-content">

        <div className="main-console">

      <section className="operations-panel">
        <h2>MAIN MENU</h2>

      <div className="operations">
      <p className="active">[1] Clear Temporary Files</p>
      <p>[2] clean Windows Temp</p>
      <p>[3] Flush DNS Cache</p>
      <p>[4] Show System Memory</p>
      <p>[5] Check Disk Space</p>
      <p>[6] Run Network Diagnostics</p>
      <p>[7] System Information</p>
      <p>[8] Exit</p>
      </div>
      </section>
       
      <aside className="windows-panel">
        <div className="windows-logo">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </aside>

      </div>

      <div className="status-panel">
        <p>System Status: <span>Ready</span></p>
        <p>Select an option (1-8):_</p>
      </div>
      </div>
      </main>

      <footer className="app-footer">

      <div div className="footer-left">
       <span className="footer-shield"></span>
       <span>Safe. Reliable. Built for Windows.</span>  
       </div>

       <div className="footer-right">
        <span>WINTOOLS Team</span>
        <span className="footer-divider">|</span>
        <span>v1.0</span>
       </div>
      </footer>

    </div>
  );
}
export default App;