'use client';

import React, { useState, useEffect } from 'react';
import PortfolioLayout from './PortfolioLayout';
import OGPImage from './OGPImage';
import SoloProjects from './projects/SoloProjects';
import ArticlesSection from './ArticlesSection';
import { IPageHead } from '../core/types/NotionPageApiResponses';
import styles from '../styles/Home.module.css';

interface Job {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  current?: boolean;
  companyUrl?: string;
  projects?: Array<{
    name: string;
    url: string;
  }>;
}

interface HomePageProps {
  latestArticles: IPageHead[];
}

const jobs: Job[] = [
  {
    id: 'cybozu',
    title: 'プロダクトエンジニア',
    company: 'サイボウズ株式会社',
    period: '2022.08 - Present',
    description: 'kintoneのアプリ運用機能開発を担当した後、SDK/CLIツール開発に参画。モブプログラミングやスクラム開発を実践している。採用活動やオンボーディングにも積極的に参加。',
    technologies: ['Java', 'JavaScript', 'TypeScript', 'SpringBoot', 'React'],
    current: true,
    companyUrl: 'https://kintone.cybozu.co.jp',
    projects: [
      { name: 'kintone JavaScript SDK', url: 'https://github.com/kintone/js-sdk' },
      { name: 'cli-kintone', url: 'https://cli.kintone.dev/' },
    ],
  },
  {
    id: 'smaregi',
    title: 'フルスタックエンジニア',
    company: '株式会社スマレジ',
    period: '2020.02 - 2022.07',
    description: 'POSアプリ管理画面の開発を担当。巨大化したコアロジックのリファクタリングを自発的に提案・実施し、適切なクラス設計と木構造を導入。他にも多くの改善案を提案・実装。',
    technologies: ['PHP', 'JavaScript', 'jQuery'],
    companyUrl: 'https://smaregi.jp',
  },
  {
    id: 'kawasaki',
    title: 'QA・テストエンジニア',
    company: '川崎重工業株式会社',
    period: '2018.06 - 2020.01',
    description: '産業用ロボットソフトウェアの評価業務をリーダーとして担当。VBSとUWSCを使用した評価工程の自動化スクリプトを開発し、評価工数を約30%削減。進捗管理の改善により、プロジェクト全体の透明性を向上。',
    technologies: ['VBS', 'UWSC', 'VBA', 'Redmine'],
    companyUrl: 'https://kawasakirobotics.com',
  },
  {
    id: 'brother',
    title: 'エンジニア',
    company: 'ブラザー工業株式会社',
    period: '2017.04 - 2018.05',
    description: '工作機械のソフトウェア設計・テスト業務を経験。製造から営業まで幅広い現場を体験。',
    technologies: ['C', 'Arduino', 'Linux'],
    companyUrl: 'https://www.brother.co.jp',
  },
];

const HomePageClient: React.FC<HomePageProps> = ({ latestArticles }) => {
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setShowScrollIndicator(false);
      } else {
        setShowScrollIndicator(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <PortfolioLayout>
        {/* Hero Section */}
        <section className={styles.hero}>
          <h1 className={styles.title}>
            <span className={styles.greeting}>Hello, I'm</span>
            <span className={styles.name}>Shaba</span>
          </h1>
          <p className={styles.tagline}>
            Web Developer & Solopreneur
          </p>
          <div className={styles.introduction}>
            <p>2児の父で、エンジニアです。</p>
            <p>自分の開発環境をいじるのが好きで、</p>
            <p>気づくと道具を作っています。</p>
          </div>
          
        </section>

        {/* About Section */}
        <section id="about" className={styles.section}>
          <div className={styles.sectionContent}>
            <h2 className={styles.sectionTitle}>About Me</h2>
            <div className={styles.aboutContent}>
              <div className={styles.aboutText}>
                <p>
                  多様な業界での経験を持つエンジニアとして、常に技術革新と業務効率化を追求してきました。
                  特に主体的な課題発見と解決提案を得意としており、「効率化」と「品質向上」を一貫したキャリアの軸としています。
                </p>
                <h3>Skills & Technologies</h3>
                <div className={styles.skillsGrid}>
                  <div className={styles.skillCategory}>
                    <h4>Frontend</h4>
                    <ul>
                      <li>React / Next.js</li>
                      <li>jQuery</li>
                      <li>TypeScript / JavaScript</li>
                      <li>CSS / Tailwind CSS</li>
                    </ul>
                  </div>
                  <div className={styles.skillCategory}>
                    <h4>Backend</h4>
                    <ul>
                      <li>Java / SpringBoot</li>
                      <li>PHP</li>
                      <li>Node.js</li>
                      <li>C / Arduino</li>
                    </ul>
                  </div>
                  <div className={styles.skillCategory}>
                    <h4>Tools & Others</h4>
                    <ul>
                      <li>Neovim</li>
                      <li>Git / GitHub</li>
                      <li>スクラム / アジャイル</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Jobs Section */}
        <section id="jobs" className={styles.section}>
          <div className={styles.sectionContent}>
            <h2 className={styles.sectionTitle}>Career Journey</h2>
            <div className={styles.timeline}>
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className={`${styles.jobCard} ${job.current ? styles.current : ''}`}
                >
                  <div className={styles.timelineDot} />
                  <div className={styles.jobContent}>
                    <div className={styles.jobInfo}>
                      <div className={styles.jobHeader}>
                        <h3 className={styles.jobTitle}>{job.title}</h3>
                        {job.current && <span className={styles.currentBadge}>Current</span>}
                      </div>
                      <h4 className={styles.company}>{job.company}</h4>
                      <p className={styles.period}>{job.period}</p>
                      <p className={styles.description}>{job.description}</p>
                      <div className={styles.technologies}>
                        {job.technologies.map((tech) => (
                          <span key={tech} className={styles.tech}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    {(job.companyUrl || (job.projects && job.projects.length > 0)) && (
                      <div className={styles.companySection}>
                        {job.companyUrl && (
                          <a
                            href={job.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.companyImageContainer}
                          >
                            <OGPImage
                              url={job.companyUrl}
                              alt={`${job.company}のロゴ`}
                              className={styles.companyImage}
                            />
                          </a>
                        )}
                        {job.projects && job.projects.length > 0 && (
                          <>
                            {job.projects.map((project) => (
                              <a
                                key={project.name}
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.projectImageContainer}
                                title={project.name}
                              >
                                <OGPImage
                                  url={project.url}
                                  alt={project.name}
                                  className={styles.projectImage}
                                />
                              </a>
                            ))}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Works Section */}
        <section id="works" className={styles.section}>
          <div className={styles.sectionContent}>
            <h2 className={styles.sectionTitle}>Solo Projects</h2>
            <SoloProjects />
          </div>
        </section>

        {/* Articles Section */}
        <section id="articles" className={styles.section}>
          <div className={styles.sectionContent}>
            <h2 className={styles.sectionTitle}>Latest Articles</h2>
            <ArticlesSection articles={latestArticles} />
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className={styles.section}>
          <div className={styles.sectionContent}>
            <h2 className={styles.sectionTitle}>Get In Touch</h2>
            <div className={styles.contactGrid}>
              <div className={styles.contactInfo}>
                <h3>Contact Information</h3>
                
                <div className={styles.contactItem}>
                  <h4>Email</h4>
                  <a href="mailto:work.shaba.dev@gmail.com" className={styles.contactLink}>
                    work.shaba.dev@gmail.com
                  </a>
                </div>

                <div className={styles.contactItem}>
                  <h4>GitHub</h4>
                  <a 
                    href="https://github.com/shabaraba" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={styles.contactLink}
                  >
                    @shabaraba
                  </a>
                </div>

                <div className={styles.contactItem}>
                  <h4>Social</h4>
                  <div className={styles.socialLinks}>
                    <a 
                      href="https://twitter.com/shaba_dev" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={styles.socialLink}
                    >
                      <span className={styles.socialIcon}>𝕏</span>
                      X
                    </a>
                    <a 
                      href="https://qiita.com/shabaraba" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={styles.socialLink}
                    >
                      <span className={styles.socialIcon}>📄</span>
                      Qiita
                    </a>
                  </div>
                </div>
              </div>

              <div className={styles.contactForm}>
                <h3>Send a Message</h3>
                <p className={styles.formDescription}>
                  お仕事のご依頼、技術相談、またはただのご挨拶でも、お気軽にご連絡ください。
                </p>
                
                <a 
                  href="https://forms.gle/5KLSAY1KkvAXQ5wi8" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.formButton}
                >
                  お問い合わせフォームを開く
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Scroll Indicator - Global */}
        {showScrollIndicator && (
          <div 
            className={styles.scrollIndicator}
            onClick={() => {
              const aboutSection = document.getElementById('about');
              if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            style={{ cursor: 'pointer' }}
          >
            <span className={styles.scrollText}>Scroll Down</span>
            <div className={styles.scrollArrow}></div>
          </div>
        )}
      </PortfolioLayout>
  );
}

export default HomePageClient;
