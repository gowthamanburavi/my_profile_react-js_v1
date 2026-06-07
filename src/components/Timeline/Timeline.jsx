import React from 'react'

const experienceData = [
    {
        date: 'Oct 2024 - Present',
        title: 'Software Engineer 3',
        company: 'Relx',
        desc: 'Driving core frontend initiatives and architectural improvements for enterprise-scale platforms. Focusing on scalability, performance, and modern React patterns.'
    },
    {
        date: 'Feb 2025 - Sep 2025',
        title: 'Frontend Developer',
        company: 'Website Learners Private Limited',
        desc: 'Leading features for GravityWrite using React & TypeScript. Revamped data fetching with RTK Query and optimized builds with Vite.'
    },
    {
        date: 'Jan 2024 - Aug 2024',
        title: 'Senior Software Engineer',
        company: 'Hexaware Technologies Ltd.',
        desc: 'Migrated legacy apps to React, improving performance by 40%. Designed reusable UI components and optimized APIs with RTK Query.'
    },
    {
        date: 'Apr 2022 - Dec 2023',
        title: 'Software Engineer',
        company: 'Focuscraft Tech Private Ltd.',
        desc: 'Spearheaded frontend for CRM modernization, driving a 50% improvement in user satisfaction through optimized state management.'
    },
    {
        date: 'Mar 2015 - Nov 2017',
        title: 'System Engineer',
        company: 'Tata Consultancy Services Ltd.',
        desc: 'Developed multilingual airline websites and automated content workflows, reducing manual efforts by 50%.'
    },
    {
        date: '2010 - 2014',
        title: 'B.E. Computer Science',
        company: 'SNS College of Technology',
        desc: 'Graduated from Coimbatore with a strong focus on core engineering and computer science principles.'
    }
];

export const Timeline = () => {
    return (
        <section className="education" id="education">
            <h1 className="topic-heading">Journey & Experience</h1>
            <div className="education-container">
                <div className="timeline">
                    <ul>
                        {experienceData.map((item, index) => (
                            <li className="timeline-item" key={index}>
                                <div className="timeline-dot"></div>
                                <div className="timeline-content">
                                    <span className="timeline-date">{item.date}</span>
                                    <h2 className="timeline-title">
                                        {item.title} {item.company && `| ${item.company}`}
                                    </h2>
                                    <p className="timeline-desc">{item.desc}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}
