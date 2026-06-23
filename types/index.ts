// ─────────────────────────────────────────────────────────────────────────────
// PVGC — Global TypeScript Types
// ─────────────────────────────────────────────────────────────────────────────

// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavLink {
  label: string
  href:  string
}

// ─── Services ─────────────────────────────────────────────────────────────────

export interface ServiceItem {
  name:  string
  astm?: string
}

export interface ServiceCategory {
  id:          string
  category:    string
  slug:        string
  description: string
  services:    ServiceItem[]
  highlight?:  boolean
}

// ─── Industries ───────────────────────────────────────────────────────────────

export interface Industry {
  id:          string
  name:        string
  description: string
  icon:        string
}

// ─── Stat ─────────────────────────────────────────────────────────────────────

export interface Stat {
  value:       string
  label:       string
  description: string
}

// ─── Differentiator ──────────────────────────────────────────────────────────

export interface Differentiator {
  title:       string
  description: string
  icon:        string
}

// ─── Project / Case Study ────────────────────────────────────────────────────

export interface Project {
  id:           string
  title:        string
  client?:      string
  industry:     string
  services:     string[]
  description:  string
  year?:        number
  featured?:    boolean
  coverImage?:  string
}

// ─── Contact Form ─────────────────────────────────────────────────────────────

export interface ContactFormData {
  name:       string
  company?:   string
  email:      string
  phone?:     string
  service?:   string
  message:    string
}

// ─── Animation helpers ────────────────────────────────────────────────────────

export type AnimationVariant = 'fadeIn' | 'fadeUp' | 'fadeLeft' | 'fadeRight' | 'scaleIn'

export interface RevealProps {
  variant?:  AnimationVariant
  delay?:    number
  duration?: number
  children:  React.ReactNode
  className?: string
}
