import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Clock } from 'lucide-react';
import '../../../css/events.css';
import styles from './Events.module.css';


interface Event {
  id: number;
  title: string;
  image: string;
  location: string;
  time: string;
  description: string;
}

const EVENTS: Event[] = [
  {
    id: 1,
    title: 'Building Effective Digital Learning Experiences',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    location: 'Seoul, South Korea',
    time: '08.00 - 11.30',
    description: 
      'This hands-on workshop focuses on designing engaging and accessible digital learning experiences.  Participants will explore modern instructional design techniques, learner engagement strategies, and real-world examples from online education platforms.',
  },
  {
    id: 2,
    title: 'Modern Software Engineering with React & Node.js',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    location: 'Incheon, South Korea',
    time: '10.00 - 14.30',
    description:
      'A practical workshop covering modern software engineering practices using React and Node.js, including clean architecture, testing strategies, and API design.',
  },
  {
    id: 3,
    title: 'Conversational English for Professional Communication',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    location: 'California, United State',
    time: '08.00 - 11.30',
    description:
      'Improve your professional English speaking skills with real-world conversations, presentations, and workplace scenarios led by certified instructors.',
  },
  {
    id: 4,
    title: 'Applied Mathematics for Problem Solving',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    location: 'California, United State',
    time: '08.00 - 11.30',
    description:
      'This session focuses on applying mathematical thinking to real-world problems, including optimization, probability, and logical reasoning.',
  },
  {
    id: 5,
    title: 'Climate Science and Environmental Sustainability',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    location: 'California, United State',
    time: '08.00 - 11.30',
    description:
      'An in-depth seminar exploring climate change, sustainability strategies, and how science-driven policies can shape a greener future.',
  },
  {
    id: 6,
    title: 'Personal Finance & Investment Fundamentals',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    location: 'California, United State',
    time: '08.00 - 11.30',
    description:
      'Learn the basics of budgeting, investing, and long-term financial planning, including stocks, ETFs, and risk management.',
  },
];

export default function Events() {
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;
  const totalPages = Math.ceil(EVENTS.length / itemsPerPage);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  const startIndex = (page - 1) * itemsPerPage;
  const displayedEvents = EVENTS.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className={styles.container}>
      <div className={styles.contentWrapper}>
        {/* Events Grid */}
        <div className={styles.eventsGrid}>
          {displayedEvents.map((event) => (
            <div key={event.id} className={styles.eventCard}>
              {/* Image */}
              <img
                src={event.image}
                alt={event.title}
                className={styles.eventImage}
              />

              {/* Content */}
              <div className={styles.eventContent}>
                <div>
                  <h3 className={styles.eventTitle}>{event.title}</h3>

                  {/* Location */}
                  <div className={styles.infoRow}>
                    <MapPin className={styles.icon} size={18} />
                    <span className={styles.infoText}>{event.location}</span>
                  </div>

                  {/* Time */}
                  <div className={`${styles.infoRow} ${styles.timeInfo}`}>
                    <Clock className={styles.icon} size={18} />
                    <span className={styles.infoText}>{event.time}</span>
                  </div>

                  {/* Description */}
                  <p className={styles.description}>{event.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className={styles.paginationWrapper}>
          <button
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
            className={styles.paginationButton}
            aria-label="Previous page"
          >
            <ChevronLeft size={20} />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => handlePageChange(num)}
              className={`${styles.paginationNumber} ${
                page === num ? styles.active : ''
              }`}
              aria-label={`Go to page ${num}`}
              aria-current={page === num ? 'page' : undefined}
            >
              {num}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(page + 1)}
            disabled={page === totalPages}
            className={styles.paginationButton}
            aria-label="Next page"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
