import { useState, useRef, useEffect } from 'react';
import { Terminal, ShieldAlert, Cpu, HardDrive } from 'lucide-react';

const InteractiveTerminal = () => {
  const [history, setHistory] = useState([
    { type: 'system', content: 'Aditya Sharma | Portfolio Terminal' },
    { type: 'system', content: 'A small portfolio shell emulator. Commands are simulated.' },
    { type: 'system', content: 'Type "help" to view the list of available commands.' },
    { type: 'system', content: '' }
  ]);
  const [input, setInput] = useState('');
  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  // Command configurations
  const commands = {
    help: [
      'Available commands:',
      '  help       - Display this list of commands',
      '  skills     - List software, AI, and cloud skills',
      '  projects   - Show selected public repositories',
      '  experience - Display experience and education',
      '  contact    - Print contact information and social handles',
      '  clear      - Clear terminal screen',
      '  resume     - Show resume download link'
    ],
    skills: [
      'Programming: Python, Java, JavaScript, TypeScript, Bash',
      '',
      'Cloud: AWS, EC2, S3, Lambda, API Gateway, IAM, DynamoDB, Cognito',
      '',
      'DevOps: Docker, Git, GitHub Actions, CI/CD, Linux, Nginx, Kubernetes, Terraform',
      'Backend: Node.js, Express.js, REST APIs, MongoDB, Firebase',
      'Frontend: React, Next.js, Vite, Tailwind CSS, HTML5, CSS3'
    ],
    projects: [
      'Selected public repositories:',
      '  CloudWise AI     - AWS cloud operations and cost optimization',
      '  ResQLink Civic AI - AI-assisted disaster response coordination',
      '  TalentLens AI    - AI hiring and career guidance',
      '  Nexora AI OS     - Agentic development workspace',
      '  NetraAI, AI Cloud Lab Assistant, Docker CI/CD Pipeline',
      '  Visit github.com/Advaitam07 for source and project details.'
    ],
    experience: [
      '  Software Development Intern - ASAKO (Oct 2026 - Present)',
      '  Domain Team Member - GDG On Campus, PRMIT&R (Oct 2026 - Present)',
      '  Campus Ambassador - TATA SONS LIMITED (Aug-Nov 2026)',
      '  IT Lead - AWS Student Builder Groups, PRMIT&R (Nov 2025 - Present)',
      '  B.Tech Information Technology - PRMIT&R (2025-2029)'
    ],
    contact: [
      'Connect with me:',
      '  Email:    adityapradipsharma@gmail.com',
      '  Phone:   +91 88560 76779',
      '  GitHub:   https://github.com/Advaitam07',
      '  LinkedIn: https://www.linkedin.com/in/aditya-sharma-73b377363'
    ],
    resume: [
      'Aditya Pradeep Sharma — Software Engineer | AI | Cloud',
      'B.Tech Information Technology, PRMIT&R (2025–2029)',
      'Download the PDF resume using the button above or below.',
      'Email: adityapradipsharma@gmail.com',
      'GitHub: https://github.com/Advaitam07'
    ]
  };

  const handleCommand = (cmdStr) => {
    const trimmed = cmdStr.trim();
    const commandLower = trimmed.toLowerCase();
    
    // Track Command Output
    let response = [];
    let isCommandValid = false;

    if (commandLower === '') {
      response = [''];
      isCommandValid = true;
    } else if (commandLower === 'clear') {
      setHistory([]);
      setInput('');
      return;
    } else if (commands[commandLower]) {
      response = commands[commandLower];
      isCommandValid = true;
    } else {
      response = [
        `bash: ${trimmed}: command not found`,
        'Type "help" to see available command list.'
      ];
    }

    setHistory(prev => [
      ...prev,
      { type: 'input', content: cmdStr },
      ...response.map(line => ({ 
        type: isCommandValid ? 'output' : 'error', 
        content: line 
      })),
      { type: 'system', content: '' } // blank spacer
    ]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleCommand(input);
  };

  // Scroll to bottom on updates
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Focus input when terminal container clicked
  const focusTerminal = () => {
    inputRef.current?.focus();
  };

  return (
    <div className="terminal-container glass-card" onClick={focusTerminal} style={styles.terminalContainer}>
      {/* Terminal Title Bar */}
      <div style={styles.titleBar}>
        <div style={styles.windowControls}>
          <span style={{ ...styles.dot, backgroundColor: '#EF4444' }}></span>
          <span style={{ ...styles.dot, backgroundColor: '#F59E0B' }}></span>
          <span style={{ ...styles.dot, backgroundColor: '#10B981' }}></span>
        </div>
        <div style={styles.title}>
          <Terminal size={14} style={{ marginRight: '6px' }} />
          guest@aditya-portfolio: ~
        </div>
        <div style={styles.sysStats}>
          <span style={styles.statItem}><Cpu size={12} /> AWS-EC2</span>
          <span style={styles.statItem}><HardDrive size={12} /> S3-Mounted</span>
        </div>
      </div>

      {/* Terminal Content Screen */}
      <div style={styles.screen}>
        {history.map((log, index) => {
          if (log.type === 'input') {
            return (
              <div key={index} style={styles.line}>
                <span style={styles.prompt}>guest@aditya-portfolio:~$</span>{' '}
                <span style={styles.inputText}>{log.content}</span>
              </div>
            );
          }
          if (log.type === 'error') {
            return (
              <div key={index} style={{ ...styles.line, color: '#EF4444' }}>
                <ShieldAlert size={14} style={{ marginRight: '6px', display: 'inline' }} />
                {log.content}
              </div>
            );
          }
          if (log.type === 'system') {
            return (
              <div key={index} style={{ ...styles.line, color: '#10B981' }}>
                {log.content}
              </div>
            );
          }
          return (
            <div key={index} style={styles.line}>
              {log.content}
            </div>
          );
        })}
        <div ref={terminalEndRef} />

        {/* Input Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <label className="sr-only" htmlFor="portfolio-terminal-input">Terminal command</label>
          <input
            ref={inputRef}
            id="portfolio-terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={styles.input}
            autoFocus
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
          />
          <span style={styles.cursor}></span>
        </form>
      </div>
    </div>
  );
};

// Inline CSS Styles for absolute styling consistency
const styles = {
  terminalContainer: {
    fontFamily: "var(--font-mono)",
    width: '100%',
    maxHeight: '450px',
    height: '400px',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    border: '1px solid rgba(255, 153, 0, 0.2)',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4), 0 0 15px rgba(255, 153, 0, 0.15)',
    animation: 'pulseGlow 8s infinite alternate',
    fontSize: '0.9rem',
    borderRadius: '10px'
  },
  titleBar: {
    height: '38px',
    backgroundColor: '#0F131E',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 15px',
    userSelect: 'none'
  },
  windowControls: {
    display: 'flex',
    gap: '6px'
  },
  dot: {
    width: '11px',
    height: '11px',
    borderRadius: '50%',
    display: 'inline-block'
  },
  title: {
    color: 'var(--color-text-secondary)',
    fontSize: '0.8rem',
    display: 'flex',
    alignItems: 'center',
    fontWeight: '500'
  },
  sysStats: {
    display: 'flex',
    gap: '12px',
    color: '#6B7280',
    fontSize: '0.75rem',
  },
  statItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
  },
  screen: {
    flexGrow: 1,
    padding: '15px',
    backgroundColor: 'rgba(10, 15, 26, 0.95)',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    color: '#E5E7EB'
  },
  line: {
    whiteSpace: 'pre-wrap',
    minHeight: '20px',
    lineHeight: '1.5'
  },
  prompt: {
    color: 'var(--aws-orange)',
    fontWeight: 'bold'
  },
  inputText: {
    color: '#FFFFFF'
  },
  form: {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    position: 'relative'
  },
  input: {
    flexGrow: 1,
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: '#FFFFFF',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.9rem',
    paddingLeft: '8px',
    caretColor: 'var(--devops-blue)',
  }
};

export default InteractiveTerminal;
