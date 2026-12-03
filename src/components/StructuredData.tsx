import React from 'react';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://thenxtgenacademy.in';

export default function StructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    name: 'NextGen Academy',
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    description:
      'NextGen Academy is a training and skill development academy in Rasipuram, Tamil Nadu, India, offering Tally Prime, Frontend, Backend, Full Stack Development, AI & LLM Engineering, Career Guidance, Placement Training, Internships, Final Year Projects, and Soft Skills Training.',
    telephone: '+91-8925495828',
    email: 'reachus@thenxtgenacademy.in',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '3rd Floor, Kendy Plaza',
      addressLocality: 'Rasipuram',
      addressRegion: 'Namakkal, Tamil Nadu',
      addressCountry: 'IN',
    },
    areaServed: ['Rasipuram', 'Namakkal', 'Salem', 'Tamil Nadu'],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '10:00',
        closes: '19:00',
      },
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'NextGen Academy',
    url: BASE_URL,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: BASE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Reach Us',
        item: `${BASE_URL}/reach-us`,
      },
    ],
  };

  const coursesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'NextGen Academy Programs & Career Services',
    itemListElement: [
      {
        '@type': 'Course',
        position: 1,
        name: 'Tally Prime',
        description: 'Practical accounting, GST, payroll, and inventory management training in Rasipuram.',
        provider: { '@type': 'EducationalOrganization', name: 'NextGen Academy', sameAs: BASE_URL },
      },
      {
        '@type': 'Course',
        position: 2,
        name: 'Front End Development',
        description: 'HTML, CSS, JavaScript, React JS, Next.js, and responsive UI development training.',
        provider: { '@type': 'EducationalOrganization', name: 'NextGen Academy', sameAs: BASE_URL },
      },
      {
        '@type': 'Course',
        position: 3,
        name: 'Back End Development',
        description: 'Node.js, Python, Java, PHP, MySQL, database management, and REST API development.',
        provider: { '@type': 'EducationalOrganization', name: 'NextGen Academy', sameAs: BASE_URL },
      },
      {
        '@type': 'Course',
        position: 4,
        name: 'Full Stack Development',
        description: 'End-to-end web development covering frontend, backend, databases, and deployment.',
        provider: { '@type': 'EducationalOrganization', name: 'NextGen Academy', sameAs: BASE_URL },
      },
      {
        '@type': 'Course',
        position: 5,
        name: 'AI Courses & LLM Engineering',
        description: 'Artificial Intelligence, Generative AI, Prompt Engineering, Python AI, and LLM applications.',
        provider: { '@type': 'EducationalOrganization', name: 'NextGen Academy', sameAs: BASE_URL },
      },
      {
        '@type': 'Course',
        position: 6,
        name: 'Final Year Projects',
        description: 'Guided engineering, CS, and IT final year projects in Python, Java, AI, ML, and Full Stack.',
        provider: { '@type': 'EducationalOrganization', name: 'NextGen Academy', sameAs: BASE_URL },
      },
      {
        '@type': 'Course',
        position: 7,
        name: 'Industry Internship Program',
        description: 'Project-based IT internship training with certification for college and engineering students.',
        provider: { '@type': 'EducationalOrganization', name: 'NextGen Academy', sameAs: BASE_URL },
      },
      {
        '@type': 'Course',
        position: 8,
        name: 'Soft Skills Training',
        description: 'English communication, public speaking, group discussion, and interview confidence training.',
        provider: { '@type': 'EducationalOrganization', name: 'NextGen Academy', sameAs: BASE_URL },
      },
      {
        '@type': 'Course',
        position: 9,
        name: 'Career Guidance & Mentorship',
        description: '1-on-1 IT career counselling and skill roadmap guidance for students and freshers.',
        provider: { '@type': 'EducationalOrganization', name: 'NextGen Academy', sameAs: BASE_URL },
      },
      {
        '@type': 'Course',
        position: 10,
        name: 'Placement Assistance & Interview Prep',
        description: 'ATS resume building, aptitude training, technical mock interviews, and placement support.',
        provider: { '@type': 'EducationalOrganization', name: 'NextGen Academy', sameAs: BASE_URL },
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Which academy offers IT training in Rasipuram?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'NextGen Academy in Rasipuram, Tamil Nadu offers practical IT training across Full Stack, Frontend, Backend, AI & LLM Engineering, Tally Prime, Internships, Final Year Projects, and Soft Skills.',
        },
      },
      {
        '@type': 'Question',
        name: 'Where can I learn full stack development in Rasipuram?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'NextGen Academy at 3rd Floor, Kendy Plaza, Rasipuram offers a 6-month Full Stack Development course covering frontend, backend, databases, and live projects.',
        },
      },
      {
        '@type': 'Question',
        name: 'Where can I learn Tally and GST in Rasipuram?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'NextGen Academy in Rasipuram offers a 2.5-month Tally Prime training program covering GST, computer accounting, payroll, and inventory management.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which institute offers AI training near Rasipuram?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'NextGen Academy offers a 4.5-month AI Courses & LLM Engineering program covering Generative AI, Prompt Engineering, Python AI, and hands-on AI projects.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which academy provides internship training for students?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'NextGen Academy provides a 3–6 month Industry Internship Program with real-world project development and certification for college and engineering students.',
        },
      },
      {
        '@type': 'Question',
        name: 'Where can engineering students get final year project guidance?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Engineering, CS, and IT students can get 1–2 month Final Year Project guidance in Python, Java, AI, Machine Learning, and Web Development at NextGen Academy, Rasipuram.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the difference between frontend and backend development?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Frontend development builds the user interface using HTML, CSS, JavaScript, and React/Next.js, while backend development handles server-side logic, APIs, and databases.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can beginners learn full stack development?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Beginners can start with HTML, CSS, and JavaScript, then progress to frontend frameworks, backend technologies, and database management with 1-on-1 mentorship.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which institute offers both technical and soft skills training?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'NextGen Academy in Rasipuram combines technical software training with Soft Skills Training, communication classes, aptitude, and interview preparation.',
        },
      },
      {
        '@type': 'Question',
        name: 'How can I prepare for IT company interviews and campus placements?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'NextGen Academy provides Placement Assistance & Interview Prep including ATS resume building, aptitude training, technical mock interviews, and live project code reviews.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coursesSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
