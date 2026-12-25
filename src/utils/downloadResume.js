// Pure-JS valid PDF 1.4 generator for P AKASH resume download.
// Uses only verified facts provided for the portfolio — zero fabricated credentials or URLs.

function escapePdfText(text) {
  return String(text)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, ' ');
}

function wrapText(text, maxChars) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length <= maxChars) {
      current = (current + ' ' + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function buildResumePdfBlob() {
  const ops = [];
  let y = 785;
  const left = 52;
  const width = 491;

  const pushText = (x, posY, size, font, text, color = '0.09 0.10 0.13') => {
    ops.push(`${color} rg`);
    ops.push(`BT /${font} ${size} Tf 1 0 0 1 ${x} ${posY} Tm (${escapePdfText(text)}) Tj ET`);
  };

  const pushRule = (posY, gray = '0.82 0.84 0.88', thickness = 0.7) => {
    ops.push(`${thickness} w ${gray} RG ${left} ${posY} m ${left + width} ${posY} l S`);
  };

  const pushSectionTitle = (title) => {
    y -= 18;
    pushText(left, y, 9.5, 'F2', title.toUpperCase(), '0.19 0.36 0.86');
    y -= 5;
    pushRule(y, '0.85 0.87 0.92', 0.6);
    y -= 14;
  };

  // Header Accent Bar
  ops.push('0.31 0.55 1.0 rg 0 834 595 8 re f');

  // Name & Title
  pushText(left, y, 22, 'F2', 'P AKASH', '0.05 0.06 0.09');
  y -= 16;
  pushText(
    left,
    y,
    10.5,
    'F1',
    'Software Developer  |  Python Developer  |  B.E. Computer Science & Engineering Student',
    '0.32 0.35 0.42'
  );
  y -= 14;
  pushText(
    left,
    y,
    8.5,
    'F1',
    'myownworld1428@gmail.com  |  github.com/thenameisakashp  |  linkedin.com/in/akash-p-9415b0343',
    '0.36 0.39 0.46'
  );
  y -= 8;
  pushRule(y, '0.19 0.36 0.86', 1.0);

  // Summary
  pushSectionTitle('Summary');
  const summary =
    'Computer Science and Engineering student at Government Engineering College, Hassan (VTU, 2028) focused on Python, backend architecture, full-stack web development, and AI-powered applications. Experienced in building practical, real-world software solutions including computer-vision automation and multilingual civic platforms through hands-on engineering and hackathons.';
  for (const line of wrapText(summary, 94)) {
    pushText(left, y, 9, 'F1', line, '0.18 0.20 0.24');
    y -= 12.5;
  }

  // Education
  pushSectionTitle('Education');
  pushText(left, y, 10, 'F2', 'Bachelor of Engineering - Computer Science and Engineering', '0.07 0.08 0.11');
  pushText(445, y, 9, 'F2', 'Expected 2028', '0.28 0.31 0.38');
  y -= 13;
  pushText(left, y, 9, 'F1', 'Government Engineering College, Hassan (Visvesvaraya Technological University)', '0.32 0.35 0.42');
  pushText(465, y, 9, 'F1', 'CGPA: 7.7', '0.19 0.36 0.86');
  y -= 6;

  // Technical Skills
  pushSectionTitle('Technical Skills');
  const skillRows = [
    ['Programming:', 'Python, Java, C'],
    ['Backend:', 'Flask, FastAPI, Django, Node.js, Express.js, Socket.IO'],
    ['Frontend:', 'HTML, CSS, JavaScript, React, Bootstrap'],
    ['Databases:', 'MySQL, SQLite, MongoDB'],
    ['Tools & Platforms:', 'Git, GitHub, VS Code, Docker'],
    ['Focus Areas:', 'Backend Development, Full-Stack Development, AI Applications, Open Source, Problem Solving'],
  ];
  for (const [label, vals] of skillRows) {
    pushText(left, y, 9, 'F2', label, '0.12 0.14 0.18');
    pushText(left + 96, y, 9, 'F1', vals, '0.26 0.29 0.35');
    y -= 13.5;
  }

  // Featured Projects
  pushSectionTitle('Selected Projects');

  const projects = [
    {
      name: 'Smart Attendance System',
      stack: 'Python, OpenCV, YuNet, SFace, Flask, Tkinter, SQLite',
      bullets: [
        'Engineered an automated face detection and recognition attendance platform using YuNet and SFace models.',
        'Implemented student management, timetable-based scheduling, admin dashboard, and scheduled/manual modes.',
      ],
    },
    {
      name: 'BharatVani - Multilingual Voice-First Civic Platform (Hackathon Project)',
      stack: 'React, FastAPI, Python, Docker',
      bullets: [
        'Built an AI-powered civic complaint platform supporting Kannada, Hindi, English, Tamil, and Telugu.',
        'Delivered voice intake, complaint registration, location capture, image uploads, tracking, and admin triage.',
      ],
    },
    {
      name: 'Campus Navigator',
      stack: 'Web Technologies',
      bullets: [
        'Created a digital navigation solution to help students locate and navigate campus facilities.',
      ],
    },
    {
      name: 'Personal Developer Portfolio',
      stack: 'React, Vite, Tailwind CSS, Framer Motion, GSAP, Lenis',
      bullets: [
        'Designed and built an interactive dark-mode portfolio with smooth scrolling and live GitHub integration.',
      ],
    },
  ];

  for (const p of projects) {
    pushText(left, y, 9.5, 'F2', p.name, '0.07 0.08 0.11');
    y -= 11.5;
    pushText(left, y, 8.2, 'F1', `Tech: ${p.stack}`, '0.19 0.36 0.86');
    y -= 12;
    for (const b of p.bullets) {
      for (const line of wrapText(`- ${b}`, 92)) {
        pushText(left + 8, y, 8.6, 'F1', line, '0.24 0.27 0.33');
        y -= 11.5;
      }
    }
    y -= 6;
  }

  // Experience & Direction
  pushSectionTitle('Experience & Focus');
  const highlights = [
    'Hackathon Participation: Collaborated on BharatVani multilingual civic AI platform.',
    'Applied Engineering: Designed full-stack and computer-vision projects with Python backends and React UIs.',
    'Ongoing Goals: Actively exploring AI & scalable backend engineering and preparing for open-source contributions.',
  ];
  for (const h of highlights) {
    for (const line of wrapText(`- ${h}`, 92)) {
      pushText(left + 8, y, 8.7, 'F1', line, '0.24 0.27 0.33');
      y -= 12;
    }
  }

  // Footer
  pushRule(48, '0.88 0.90 0.94', 0.5);
  pushText(
    left,
    34,
    7.8,
    'F1',
    'P AKASH  -  Turning ideas into meaningful digital experiences.',
    '0.48 0.51 0.58'
  );
  pushText(440, 34, 7.8, 'F1', 'github.com/thenameisakashp', '0.48 0.51 0.58');

  const streamContent = ops.join('\n');
  const objects = [];
  const addObj = (body) => {
    objects.push(body);
    return objects.length;
  };

  addObj('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  addObj('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  addObj(
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n'
  );
  addObj('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  addObj('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');
  addObj(
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`
  );

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerResumeDownload() {
  const blob = buildResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'P_AKASH_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
