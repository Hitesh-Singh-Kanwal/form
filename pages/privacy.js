import React from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

const PrivacyPage = () => {
  return (
    <div style={{ background: 'var(--bg)', color: 'var(--text)', minHeight: '100vh', padding: '2rem 0' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 2rem', marginBottom: '2rem' }}>
        <Link href="/">
          <a style={{ display: 'inline-flex', alignItems: 'center', gap: '.5rem', color: 'var(--accent)', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }}>
            <ArrowLeft size={20} /> Back to Home
          </a>
        </Link>
      </div>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 2rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '.5rem' }}>Privacy Policy</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Effective Date: January 1, 2025</p>
        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1rem' }}>1. Introduction</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            PrimaLabs ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our hardware-in-the-loop AI optimization platform and related services (collectively, the "Services").
          </p>
        </section>
        {/* Additional policy content omitted for brevity; reuse component if needed */}
      </div>
    </div>
  )
}

export default PrivacyPage

