import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { blogPosts } from '../i18n/translations.js';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import './Blogs.css';

const ALL = '__all__';
const TONES = { CAP: 'blue', BTP: 'green', AI: 'yellow', ABAP: 'red' };
const TAGS = [...new Set(blogPosts.flatMap((post) => post.tags))];

const postsFor = (filter) =>
    filter === ALL ? blogPosts : blogPosts.filter((post) => post.tags.includes(filter));

export default function Blogs() {
    const { t } = useLanguage();
    const [active, setActive] = useState(ALL);
    // Ab dem ersten Filterklick erscheinen Einträge sofort, ohne Einblenden
    const [filtered, setFiltered] = useState(false);

    const applyFilter = (filter) => {
        setActive(filter);
        setFiltered(true);
    };

    return (
        <section className="section blogs" id="blogs">
            <div className="container">
                <Reveal className="grid section-head">
                    <p className="meta section-head__note">{t.blogs.eyebrow}</p>
                    <div className="section-head__body">
                        <h2 className="section-heading">{t.blogs.heading}</h2>
                        <p className="section-sub">{t.blogs.subheading}</p>
                    </div>
                </Reveal>

                <div className="blogs__filter" role="group" aria-label={t.blogs.filterLabel}>
                    {[ALL, ...TAGS].map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            className={`blogs__option${active === filter ? ' blogs__option--active' : ''}`}
                            aria-pressed={active === filter}
                            onClick={() => applyFilter(filter)}
                        >
                            {filter === ALL ? t.blogs.filterAll : filter}{' '}
                            <span className="blogs__count">{postsFor(filter).length}</span>
                        </button>
                    ))}
                </div>

                <ul className="blogs__list">
                    {postsFor(active).map((post) => (
                        <Reveal as="li" key={post.url} instant={filtered}>
                            <BlogEntry post={post} cta={t.blogs.readCta} />
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function BlogEntry({ post, cta }) {
    return (
        <a className="blog-entry" href={post.url} target="_blank" rel="noopener noreferrer">
            <h3 className="blog-entry__title" lang="en">
                {post.title}
            </h3>
            <ul className="blog-entry__tags">
                {post.tags.map((tag) => (
                    <li key={tag} className={`tag tag--${TONES[tag]}`}>
                        {tag}
                    </li>
                ))}
            </ul>
            <span className="blog-entry__cta">
                {cta}
                <Icon name="arrow-up-right" />
            </span>
        </a>
    );
}
