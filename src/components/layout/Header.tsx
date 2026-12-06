"use client";

import Link from 'next/link';
import { Mail, Phone, Menu, X, ChevronDown } from 'lucide-react';
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import Image from 'next/image';
import styles from './Header.module.css';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [admissionLink, setAdmissionLink] = useState<string>('');
  const supabase = createClient();

  useEffect(() => {
    async function fetchAnnouncements() {
      const { data, error } = await supabase
        .from('announcements')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });
      
      if (data && !error && data.length > 0) {
        setAnnouncements(data);
      } else {
        setAnnouncements([{ id: 'default', title: 'Admissions', content: 'Admissions Open for 2027–28 • Apply Now for Science (PCMB, PCMC) and Commerce • Better Education for a Better World' }]);
      }
    }
    async function fetchAdmissionLink() {
      const { data } = await supabase.from('global_settings').select('admission_form_link').eq('id', 1).single();
      if (data?.admission_form_link) setAdmissionLink(data.admission_form_link);
    }
    fetchAnnouncements();
    fetchAdmissionLink();
  }, [supabase]);

  const navLinks = [
    { title: 'Home', path: '/' },
    { title: 'About Us', path: '/about-us' },
    { 
      title: 'Academics', 
      path: '#',
      dropdown: [
        { title: 'Courses', path: '/academics/courses' },
        { title: 'Faculty', path: '/faculty' },
        { title: 'Facilities', path: '/facilities' },
      ]
    },
    { 
      title: 'Admissions', 
      path: '#',
      dropdown: [
        { title: 'Admission Process', path: '/admissions/process' },
      ]
    },
    { title: 'Careers', path: '/careers' },
    { title: 'Gallery', path: '/gallery' },
    { title: 'News', path: '/news' },
    { title: 'Contact Us', path: '/contact-us' },
  ];

  const toggleDropdown = (title: string) => {
    if (activeDropdown === title) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(title);
    }
  };

  return (
    <header className={styles.header}>
      {/* Top Information Bar */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarContainer}`}>
          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <Mail className={styles.yellowIcon} size={16} />
              <span>milagrespucmangalore@yahoo.co.in</span>
            </div>
            <div className={styles.contactItem}>
              <Phone className={styles.yellowIcon} size={16} />
              <span>0824-2448633 / 7026012900</span>
            </div>
          </div>
          <div className={styles.socialIcons}>
            <a href="https://www.instagram.com/milagrespucollege/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={styles.socialIcon}><FaInstagram size={18} /></a>
            <Link href="#" className={styles.socialIcon}><FaFacebook size={18} /></Link>
            <Link href="#" className={styles.socialIcon}><FaYoutube size={18} /></Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className={styles.navWrapper}>
        <div className={`container ${styles.navContainer}`}>
          <div className={styles.logoArea}>
            <Link href="/" className={styles.logoLink}>
              <Image
                src="/images/branding/logo.jpg"
                alt="Milagres PU College Logo"
                width={80}
                height={96}
                className={styles.logoImage}
                priority
              />
              <div className={styles.logoText}>
                <span className={styles.logoTextLine1}>MILAGRES</span>
                <span className={styles.logoTextLine2}>PRE-UNIVERSITY</span>
                <span className={styles.logoTextLine3}>COLLEGE</span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className={styles.desktopNav}>
            <ul className={styles.navLinks}>
              {navLinks.map((link) => (
                <li key={link.title} className={link.dropdown ? styles.hasDropdown : ''}>
                  {link.dropdown ? (
                    <div className={styles.dropdownTrigger}>
                      <span className={styles.navLink}>
                        {link.title} <ChevronDown size={14} />
                      </span>
                      <ul className={styles.dropdownMenu}>
                        {link.dropdown.map((subItem) => (
                          <li key={subItem.title}>
                            <Link href={subItem.path} className={styles.dropdownItem}>
                              {subItem.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <Link href={link.path} className={styles.navLink}>
                      {link.title}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {admissionLink && (
            <a href={admissionLink} target="_blank" rel="noopener noreferrer" className={styles.admitBtn}>
              Admission Form
            </a>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className={styles.mobileMenuBtn}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation List */}
      {isMobileMenuOpen && (
        <nav className={styles.mobileNav}>
          <ul className={styles.mobileNavLinks}>
            {navLinks.map((link) => (
              <li key={link.title} className={link.dropdown ? styles.mobileHasDropdown : ''}>
                {link.dropdown ? (
                  <>
                    <div 
                      className={styles.mobileDropdownTrigger}
                      onClick={() => toggleDropdown(link.title)}
                    >
                      <span>{link.title}</span>
                      <ChevronDown size={20} className={activeDropdown === link.title ? styles.rotate : ''} />
                    </div>
                    {activeDropdown === link.title && (
                      <ul className={styles.mobileSubLinks}>
                        {link.dropdown.map((subItem) => (
                          <li key={subItem.title}>
                            <Link
                              href={subItem.path}
                              className={styles.mobileSubLink}
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {subItem.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    href={link.path}
                    className={styles.mobileNavLink}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Announcement Ticker */}
      <div className={styles.tickerBar}>
        <div className={styles.tickerHeader}>ANNOUNCEMENT:</div>
        <div className={styles.marquee}>
          <p>
            {announcements.map((ann, idx) => (
              <span key={ann.id}>
                {ann.title && ann.title.trim() !== '' ? <strong>{ann.title}: </strong> : ''}{ann.content}
                {idx !== announcements.length - 1 && <span style={{ margin: '0 2rem', opacity: 0.5 }}>|</span>}
              </span>
            ))}
          </p>
        </div>
      </div>
    </header>
  );
}
