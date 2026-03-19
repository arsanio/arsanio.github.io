import { Article } from './types';

const STORAGE_KEY = 'arsanio_articles';

const defaultArticles: Article[] = [
  {
    id: 'welcome',
    title: 'Welcome to arsan.io',
    content: `Welcome to arsan.io — The Hacker's Encyclopedia.

This is your personal knowledge base where you can write, edit, and organize articles on any topic. Think of it as your own private wiki with a cyberpunk aesthetic.

HOW TO USE
──────────
• Click "New Article" to create a new entry
• Click any article title in the sidebar to read it
• Use the "Edit" button to modify existing articles
• Add tags to categorize your articles
• Use the search bar to find articles quickly

FEATURES
────────
• All articles are saved locally in your browser
• Full create, read, update, and delete functionality
• Tag-based organization
• Real-time search across titles and content
• Matrix-style binary rain background

This platform was built for those who value knowledge and the art of documentation. Start writing your first article now.

> "Information is power. But like all power, there are those who want to keep it for themselves." — Aaron Swartz`,
    tags: ['welcome', 'guide', 'documentation'],
    createdAt: Date.now() - 100000,
    updatedAt: Date.now() - 100000,
  },
  {
    id: 'binary',
    title: 'Understanding Binary Code',
    content: `Binary code is the fundamental language of computers. It uses only two symbols: 0 and 1 (also called bits). Every piece of data a computer processes is ultimately represented in binary.

THE BASICS
──────────
A single binary digit (bit) can represent two states:
  0 = OFF / FALSE
  1 = ON / TRUE

A group of 8 bits = 1 byte, which can represent 256 different values (2^8).

BINARY TO DECIMAL
─────────────────
  0000 0001 = 1
  0000 0010 = 2
  0000 0100 = 4
  0000 1000 = 8
  0001 0000 = 16
  0010 0000 = 32
  0100 0000 = 64
  1000 0000 = 128

WHY BINARY?
───────────
Computers use binary because their electronic circuits have two stable states — high voltage (1) and low voltage (0). This makes binary the most reliable way to store and process information electronically.

Everything you see on your screen — text, images, videos — is all binary underneath. Even this article is stored as sequences of 0s and 1s.

> "There are only 10 types of people in the world: those who understand binary, and those who don't."`,
    tags: ['binary', 'computing', 'fundamentals'],
    createdAt: Date.now() - 80000,
    updatedAt: Date.now() - 80000,
  },
  {
    id: 'encryption',
    title: 'Introduction to Encryption',
    content: `Encryption is the process of encoding information so that only authorized parties can access it. It converts plaintext into ciphertext using an algorithm and a key.

TYPES OF ENCRYPTION
───────────────────

1. Symmetric Encryption
   - Same key for encryption and decryption
   - Examples: AES, DES, Blowfish
   - Faster but key distribution is challenging

2. Asymmetric Encryption
   - Uses a public key and a private key
   - Examples: RSA, ECC, Diffie-Hellman
   - Slower but solves key distribution problem

COMMON ALGORITHMS
─────────────────
AES (Advanced Encryption Standard)
  - Block cipher with 128, 192, or 256-bit keys
  - Used by governments and organizations worldwide
  - Considered highly secure

RSA (Rivest-Shamir-Adleman)
  - Based on the difficulty of factoring large prime numbers
  - Widely used for secure data transmission
  - Key sizes: 2048-bit or 4096-bit recommended

HASHING vs ENCRYPTION
─────────────────────
Hashing is one-way (cannot be reversed):
  SHA-256, MD5, bcrypt

Encryption is two-way (can be decrypted):
  AES, RSA, ChaCha20

> "Privacy is not something that I'm merely entitled to, it's an absolute prerequisite." — Marlon Brando`,
    tags: ['encryption', 'security', 'cryptography'],
    createdAt: Date.now() - 60000,
    updatedAt: Date.now() - 60000,
  },
];

export function getArticles(): Article[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load articles:', e);
  }
  // First time — seed with defaults
  saveArticles(defaultArticles);
  return defaultArticles;
}

export function saveArticles(articles: Article[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
  } catch (e) {
    console.error('Failed to save articles:', e);
  }
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}
