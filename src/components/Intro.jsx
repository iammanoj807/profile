import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { renderBoldText } from '../utils/renderBoldText';
import portrait from '../assets/manoj-portrait.webp';

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const inWords = (n) => NUMBER_WORDS[n] ?? String(n);

const external = (href) => (href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' });

const Intro = () => {
    const { name, tagline, bio, email, resume_link, social_links, openSource } = portfolioData;
    const profile = (label) => social_links.find(l => l.name === label)?.url;
    const links = [
        { label: 'Email', href: `mailto:${email}` },
        { label: 'CV', href: resume_link },
        { label: 'Scholar', href: profile('Google Scholar') },
        { label: 'ResearchGate', href: profile('ResearchGate') },
        { label: 'GitHub', href: profile('GitHub') },
        { label: 'LinkedIn', href: profile('LinkedIn') }
    ].filter(l => l.href);
    const merged = inWords(openSource.length);

    return (
        <header className="intro">
            <div className="intro-text">
                <h1 className="name">{name}</h1>
                {/* Each "·" part stays on one line, so phones wrap only between parts */}
                {tagline && (
                    <p className="tagline">
                        {tagline.split(' · ').map((part, i, parts) => (
                            <React.Fragment key={part}>
                                <span className="link-item">{part}{i < parts.length - 1 && ' ·'}</span>
                                {i < parts.length - 1 && ' '}
                            </React.Fragment>
                        ))}
                    </p>
                )}
                {bio.map((paragraph, i) => (
                    <p key={i}>{renderBoldText(paragraph.replace('{mergedCount}', merged))}</p>
                ))}
                {/* Each link keeps the "/" after it, and the spaces between them let the
                    line wrap on phones instead of widening the page. */}
                <p className="links">
                    {links.map((l, i) => (
                        <React.Fragment key={l.label}>
                            <span className="link-item">
                                <a href={l.href} {...external(l.href)}>{l.label}</a>
                                {i < links.length - 1 && <span className="sep" aria-hidden="true">/</span>}
                            </span>
                            {i < links.length - 1 && ' '}
                        </React.Fragment>
                    ))}
                </p>
            </div>
            <img
                className="photo"
                src={portrait}
                alt={name}
                width="240"
                height="240"
                draggable="false"
            />
        </header>
    );
};

export default Intro;
