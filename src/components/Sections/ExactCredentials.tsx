export function ExactCredentials() {
  const education = [
    {
      degree: 'B.Tech, Computer Science and Engineering (AI & ML)',
      institution: 'Lovely Professional University',
      location: 'Phagwara, Punjab',
      timeline: 'Aug 2024 – Present',
      score: 'CGPA: 6.0',
      desc: 'Specializing in Artificial Intelligence, Machine Learning, Data Structures, and Algorithms.',
    },
    {
      degree: 'Intermediate (Class XII, State Board)',
      institution: 'M.S.G College',
      location: 'Malegaon, Maharashtra',
      timeline: 'Jun 2021 – May 2023',
      score: '68.33%',
      desc: 'Higher secondary coursework in science and mathematics.',
    },
    {
      degree: 'Matriculation (Class X, State Board)',
      institution: 'R.V. Shah High School',
      location: 'Malegaon, Maharashtra',
      timeline: 'Jun 2020 – May 2021',
      score: '83.80%',
      desc: 'Secondary school foundation in science, mathematics, and computing.',
    },
  ]

  const trainingAndVolunteering = [
    {
      category: 'Training · Grade: A',
      timeline: 'Jul 2026',
      title: 'Master Data Structures & Algorithms: Build, Optimize, and Solve',
      org: 'Lovely Professional University (Centre for Professional Enhancement)',
      desc: 'Hands-on Data Structures, Algorithms, memory management, and optimization in Modern C++17. Built Smart Finance Manager using custom Linked Lists, in-place O(N log N) Merge Sort, Winsock2 HTTP server, flat-file storage, and Chart.js.',
      verifyUrl: 'https://drive.google.com/file/d/1OLfDkpNIYSjOxy6V3P3H63otzZm4-BMD/view?usp=drive_link',
      verifyLabel: 'Verify Training Certificate',
    },
    {
      category: 'Volunteering · 30+ Hours',
      timeline: 'Jul 2025',
      title: 'Community Development Project – Basic Literacy & Child Engagement',
      org: 'Zilla Parishad Primary School, Khayde Khurd (Malegaon, Nashik)',
      desc: 'Completed 30+ hours of volunteer service conducting phonics literacy, storytelling, creative learning, and hygiene sessions for students in Grades 1–4.',
      verifyUrl: 'https://drive.google.com/file/d/1fRc8jDR0NYR38Ey64ARnxAwBn-llg_-h/view?usp=drive_link',
      verifyLabel: 'Verify Volunteering Record',
    },
  ]

  const achievements = [
    {
      title: '5-Star Gold Badge in HackerRank C',
      detail: 'Earned 620/620 points in HackerRank C domain along with additional badges in C++ and Python.',
      category: 'Competitive Programming',
      badge: '620/620 Pts',
      verifyUrl: 'https://github.com/cyber2033',
      verifyLabel: 'View Profile',
    },
    {
      title: 'Solved 200+ LeetCode DSA Problems',
      detail: 'Consistent algorithmic problem solving across Trees, Graphs, Dynamic Programming, and Data Structures.',
      category: 'Algorithms · Present',
      badge: '200+ Solved',
      verifyUrl: 'https://leetcode.com/u/jay_Everything/',
      verifyLabel: 'View LeetCode',
    },
    {
      title: 'Smart India Hackathon 2026',
      detail: 'Selected in the LPU internal round (Gear UP Season 5) with Smart Krishi AI, demonstrating technical proficiency and problem-solving skills.',
      category: 'Sep 2026 · LPU Internal',
      badge: 'Selected',
      verifyUrl: 'https://github.com/cyber2033/AgrovaAI',
      verifyLabel: 'View Project',
    },
    {
      title: 'Hack-N-Win 3.0 Hackathon',
      detail: 'Participated at CGC University, Mohali, organized by D4 Community, building and collaborating under live hackathon constraints.',
      category: 'Mar 2026 · CGC Mohali',
      badge: 'Hackathon',
      verifyUrl: 'https://drive.google.com/file/d/1V03SCIz4MOCSeDR-489Fahxir4O820of/view?usp=drive_link',
      verifyLabel: 'Verify Credential',
    },
    {
      title: 'IIT Delhi zkFHE Hackathon',
      detail: 'Participated as Team Warriors (Airchains x BECon 2025), collaborating on privacy-preserving engineering challenges.',
      category: 'Feb 2025 · IIT Delhi',
      badge: 'IIT Delhi',
      verifyUrl: 'https://drive.google.com/file/d/1xL18bxDwxxcj5_4rk6SuOwxqKnRtqY2l/view?usp=drive_link',
      verifyLabel: 'Verify Credential',
    },
  ]

  const certifications = [
    {
      name: 'Introduction to Artificial Intelligence — Infosys Springboard',
      date: 'Sep 2026',
      url: 'https://drive.google.com/file/d/1hn_OOMGeFowgCalPTINGSzvZVYI3uE6_/view?usp=drive_link',
    },
    {
      name: 'Deep Learning for Developers — Infosys Springboard',
      date: 'Sep 2026',
      url: 'https://drive.google.com/file/d/1qPpnDaxlBiRurEl3eInJ6G_zsnaoZvDk/view?usp=drive_link',
    },
    {
      name: 'Database Management System Part - 1 — Infosys Springboard',
      date: 'Aug 2026',
      url: 'https://drive.google.com/file/d/1FtGDPb5WYq2ZT9xcDxCQI6hejEaGMqDK/view?usp=drive_link',
    },
    {
      name: 'Data Structures and Algorithms — iamneo, LPU',
      date: 'Jun 2026',
      url: 'https://drive.google.com/file/d/1BhDxVJa7nBAgMEmJsGmdfo9iZguU6dfx/view?usp=drive_link',
    },
  ]

  return (
    <section id="credentials" style={{ borderTop: '1px solid var(--theme-outline-variant)', paddingBlock: '6rem' }}>
      <div className="section-header">
        <p className="section-label">Foundations &amp; Records</p>
        <h2>
          Education, training<br />
          <span>and verified credentials.</span>
        </h2>
        <p className="intro">
          Academic record from Lovely Professional University, Modern C++17 DSA training, community volunteering,
          hackathons, and verified technical certifications.
        </p>
      </div>

      {/* Education Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        {education.map((edu) => (
          <article key={edu.degree} className="faq-item" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#6f7278', fontSize: '0.8rem', marginBottom: '0.75rem', fontFamily: 'monospace' }}>
                <span>{edu.timeline}</span>
                <span>{edu.location.split(',')[0]}</span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 500, margin: '0 0 0.5rem 0', color: 'var(--theme-surface-on-surface)' }}>
                {edu.degree}
              </h3>
              <div style={{ color: 'var(--theme-surface-on-surface-variant)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                {edu.institution}
              </div>
              <p style={{ fontSize: '0.85rem', lineHeight: '1.6', color: 'var(--theme-surface-on-surface-variant)' }}>
                {edu.desc}
              </p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--theme-outline-variant)' }}>
              <span style={{ fontSize: '0.75rem', color: '#6f7278', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Score</span>
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--theme-surface-on-surface)', background: 'var(--theme-surface-surface-container-higher)', padding: '0.2rem 0.6rem', borderRadius: '999px' }}>
                {edu.score}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Training & Volunteering Row */}
      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ fontSize: '1.35rem', fontWeight: 500, marginBottom: '1.5rem', color: 'var(--theme-surface-on-surface)' }}>
          Training &amp; Volunteering
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {trainingAndVolunteering.map((item) => (
            <article key={item.title} className="faq-item" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem', fontFamily: 'monospace', fontSize: '0.75rem' }}>
                  <span style={{ color: '#6f7278', textTransform: 'uppercase' }}>{item.category}</span>
                  <span style={{ color: 'var(--theme-surface-on-surface)', background: 'var(--theme-surface-surface-container-higher)', padding: '0.15rem 0.55rem', borderRadius: '999px', fontWeight: 600 }}>
                    {item.timeline}
                  </span>
                </div>
                <h4 style={{ fontSize: '1.08rem', margin: '0.4rem 0', fontWeight: 500, color: 'var(--theme-surface-on-surface)' }}>
                  {item.title}
                </h4>
                <div style={{ fontSize: '0.84rem', color: 'var(--theme-surface-on-surface-variant)', marginBottom: '0.65rem', fontWeight: 500 }}>
                  {item.org}
                </div>
                <p style={{ fontSize: '0.83rem', margin: '0 0 1.1rem 0', color: 'var(--theme-surface-on-surface-variant)', lineHeight: '1.6' }}>
                  {item.desc}
                </p>
              </div>
              <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--theme-outline-variant)' }}>
                <a
                  href={item.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '0.78rem', color: '#0071e3', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontFamily: 'monospace', fontWeight: 500 }}
                >
                  <span>{item.verifyLabel}</span>
                  <span>&#8599;</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Extracurricular Activities Row */}
      <div style={{ marginBottom: '3rem' }}>
        <h3 style={{ fontSize: '1.35rem', fontWeight: 500, marginBottom: '1.5rem', color: 'var(--theme-surface-on-surface)' }}>
          Competitive Programming &amp; Hackathons
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          {achievements.map((ach) => (
            <article key={ach.title} className="faq-item" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.72rem', color: '#6f7278', textTransform: 'uppercase' }}>{ach.category}</span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--theme-surface-on-surface)', background: 'var(--theme-surface-surface-container-higher)', padding: '0.15rem 0.5rem', borderRadius: '999px' }}>{ach.badge}</span>
                </div>
                <h4 style={{ fontSize: '1.05rem', margin: '0.5rem 0', fontWeight: 500, color: 'var(--theme-surface-on-surface)' }}>{ach.title}</h4>
                <p style={{ fontSize: '0.82rem', margin: '0 0 1rem 0', color: 'var(--theme-surface-on-surface-variant)', lineHeight: '1.6' }}>{ach.detail}</p>
              </div>

              {ach.verifyUrl && (
                <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--theme-outline-variant)' }}>
                  <a
                    href={ach.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: '0.75rem', color: '#0071e3', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontFamily: 'monospace', fontWeight: 500 }}
                  >
                    <span>{ach.verifyLabel}</span>
                    <span>&#8599;</span>
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* Certifications Row */}
      <div>
        <h3 style={{ fontSize: '1.35rem', fontWeight: 500, marginBottom: '1.5rem', color: 'var(--theme-surface-on-surface)' }}>
          Verified Technical Certifications
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.85rem' }}>
          {certifications.map((c) => (
            <a
              key={c.name}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="faq-item"
              style={{
                padding: '0.9rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
            >
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--theme-surface-on-surface)', marginBottom: '0.2rem' }}>
                  {c.name}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#6f7278', fontFamily: 'monospace' }}>
                  {c.date}
                </div>
              </div>
              <span style={{ color: '#0071e3', fontSize: '0.85rem', marginLeft: '0.75rem' }}>
                &#8599;
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
