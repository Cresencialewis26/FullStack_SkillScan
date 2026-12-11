
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LearningRoadmap.css';

const roadmapData = {
  'Software Developer': {
    'Programming Fundamentals': {
      topics: ['Variables and data types', 'Conditional statements and loops', 'Functions and recursion'],
      resources: 'https://docs.python.org/3/tutorial/'
    },
    'Data Structures': {
      topics: ['Arrays and linked lists', 'Stacks and queues', 'Trees and searching algorithms'],
      resources: 'https://www.geeksforgeeks.org/data-structures/'
    },
    'OOP Concepts': {
      topics: ['Classes and objects', 'Inheritance and polymorphism', 'Encapsulation and abstraction'],
      resources: 'https://docs.python.org/3/tutorial/classes.html'
    },
    'Problem Solving': {
      topics: ['Basic logical problems', 'Searching and sorting', 'Practice coding challenges'],
      resources: 'https://www.hackerrank.com/domains/algorithms'
    }
  },

  'Data Scientist': {
    'Python': {
      topics: ['Python basics', 'Lists, dictionaries and functions', 'NumPy and Pandas'],
      resources: 'https://pandas.pydata.org/docs/'
    },
    'Statistics': {
      topics: ['Mean, median and mode', 'Probability', 'Hypothesis testing'],
      resources: 'https://www.khanacademy.org/math/statistics-probability'
    },
    'Data Analysis': {
      topics: ['Data cleaning', 'Exploratory data analysis', 'Data visualization'],
      resources: 'https://www.kaggle.com/learn'
    },
    'SQL': {
      topics: ['SELECT and WHERE queries', 'JOIN operations', 'Grouping and aggregate functions'],
      resources: 'https://www.w3schools.com/sql/'
    }
  },

  'AI Engineer': {
    'Python': {
      topics: ['Python fundamentals', 'Functions and OOP', 'NumPy and Pandas'],
      resources: 'https://docs.python.org/3/tutorial/'
    },
    'Artificial Intelligence': {
      topics: ['Introduction to AI', 'Search algorithms', 'Knowledge representation'],
      resources: 'https://www.ibm.com/think/topics/artificial-intelligence'
    },
    'Machine Learning': {
      topics: ['Supervised and unsupervised learning', 'Regression and classification', 'Model evaluation'],
      resources: 'https://scikit-learn.org/stable/user_guide.html'
    },
    'Deep Learning and Mathematics': {
      topics: ['Linear algebra basics', 'Neural networks', 'Activation functions and backpropagation'],
      resources: 'https://www.tensorflow.org/tutorials'
    }
  },

  'Web Developer': {
    'HTML': {
      topics: ['HTML structure', 'Forms and input elements', 'Semantic HTML'],
      resources: 'https://developer.mozilla.org/en-US/docs/Web/HTML'
    },
    'CSS': {
      topics: ['Selectors and properties', 'Flexbox and Grid', 'Responsive web design'],
      resources: 'https://developer.mozilla.org/en-US/docs/Web/CSS'
    },
    'JavaScript': {
      topics: ['Variables and functions', 'Arrays and objects', 'DOM and events'],
      resources: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript'
    },
    'React': {
      topics: ['Components and JSX', 'Props and state', 'Hooks and React Router'],
      resources: 'https://react.dev/learn'
    }
  },

  'Cybersecurity Analyst': {
    'Networking': {
      topics: ['OSI and TCP/IP models', 'IP addresses and DNS', 'Common network protocols'],
      resources: 'https://www.cloudflare.com/learning/network-layer/what-is-a-computer-network/'
    },
    'Security Fundamentals': {
      topics: ['CIA triad', 'Authentication and authorization', 'Common security threats'],
      resources: 'https://www.cisa.gov/topics/cybersecurity-best-practices'
    },
    'Linux': {
      topics: ['Linux commands', 'File permissions', 'Users and processes'],
      resources: 'https://ubuntu.com/tutorials/command-line-for-beginners'
    },
    'Threat Detection': {
      topics: ['Malware and phishing awareness', 'Security logs', 'Incident response basics'],
      resources: 'https://www.cisa.gov/topics/cyber-threats-and-advisories'
    }
  },

  'Cloud Engineer': {
    'Cloud Fundamentals': {
      topics: ['What is cloud computing?', 'Public, private and hybrid cloud', 'IaaS, PaaS and SaaS'],
      resources: 'https://aws.amazon.com/what-is-cloud-computing/'
    },
    'Networking': {
      topics: ['IP addresses and DNS', 'Subnets and routing', 'Firewalls and load balancing'],
      resources: 'https://www.cloudflare.com/learning/network-layer/what-is-a-computer-network/'
    },
    'Cloud Services': {
      topics: ['Compute services', 'Cloud storage', 'Databases and deployment'],
      resources: 'https://aws.amazon.com/getting-started/'
    },
    'DevOps and Linux': {
      topics: ['Linux commands', 'Git and version control', 'CI/CD fundamentals'],
      resources: 'https://docs.github.com/en/actions'
    }
  }
};

function LearningRoadmap() {
  const navigate = useNavigate();
  const [career, setCareer] = useState('');
  const [result, setResult] = useState(null);
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    const savedCareer = localStorage.getItem('selectedCareer');
    const savedResult = localStorage.getItem('assessmentResult');

    if (savedCareer) {
      setCareer(savedCareer);
    }

    if (savedResult) {
      try {
        setResult(JSON.parse(savedResult));
      } catch (error) {
        console.error('Unable to read assessment result:', error);
      }
    }
  }, []);

  const toggleCompleted = (category) => {
    setCompleted((previous) =>
      previous.includes(category)
        ? previous.filter((item) => item !== category)
        : [...previous, category]
    );
  };

  if (!career || !roadmapData[career]) {
    return (
      <div className="roadmap-page">
        <div className="roadmap-empty">
          <h2>No career selected</h2>
          <p>Please select a career before viewing your learning roadmap.</p>
          <button onClick={() => navigate('/career-selection')}>
            Select Career
          </button>
        </div>
      </div>
    );
  }

  const careerRoadmap = roadmapData[career];
  const scores = result?.categoryScores || [];

  const roadmapCategories = Object.keys(careerRoadmap)
    .map((category) => {
      const score = scores.find((item) => item.category === category);
      return {
        category,
        percentage: score ? score.percentage : null,
        topics: careerRoadmap[category].topics,
        resources: careerRoadmap[category].resources
      };
    })
    .sort((a, b) => {
      if (a.percentage === null) return 1;
      if (b.percentage === null) return -1;
      return a.percentage - b.percentage;
    });

  const getLevel = (percentage) => {
    if (percentage === null) return 'Not assessed';
    if (percentage < 50) return 'Needs improvement';
    if (percentage < 75) return 'Developing';
    return 'Strong';
  };

  const completedCount = completed.length;

  return (
    <div className="roadmap-page">
      <div className="roadmap-container">

        <button
          className="roadmap-back"
          onClick={() => navigate('/dashboard')}
        >
          ← Back to Dashboard
        </button>

        <div className="roadmap-header">
          <span className="roadmap-tag">PERSONALIZED LEARNING</span>
          <h1>Your Learning Roadmap</h1>
          <p>
            A learning plan designed around your selected career and
            assessment performance.
          </p>
          <h3>Career: {career}</h3>
        </div>

        <div className="roadmap-progress">
          <div>
            <h3>Your learning progress</h3>
            <p>
              {completedCount} of {roadmapCategories.length} categories completed
            </p>
          </div>

          <div className="roadmap-progress-track">
            <div
              className="roadmap-progress-fill"
              style={{
                width: `${(completedCount / roadmapCategories.length) * 100}%`
              }}
            />
          </div>
        </div>

        {!result && (
          <div className="roadmap-notice">
            Complete your skill assessment to see recommendations
            arranged according to your performance.
          </div>
        )}

        <div className="roadmap-list">
          {roadmapCategories.map((item, index) => (
            <div className="roadmap-card" key={item.category}>

              <div className="roadmap-card-top">
                <div className="roadmap-number">{index + 1}</div>

                <div className="roadmap-card-heading">
                  <h2>{item.category}</h2>
                  <span className={`roadmap-level ${
                    item.percentage !== null && item.percentage >= 75
                      ? 'strong'
                      : item.percentage !== null && item.percentage >= 50
                      ? 'developing'
                      : 'needs-work'
                  }`}>
                    {getLevel(item.percentage)}
                  </span>
                </div>

                {item.percentage !== null && (
                  <div className="roadmap-score">
                    {item.percentage}%
                  </div>
                )}
              </div>

              {item.percentage !== null && (
                <div className="roadmap-score-track">
                  <div
                    className="roadmap-score-fill"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              )}

              <h4>Topics to learn</h4>
              <ul className="roadmap-topics">
                {item.topics.map((topic, topicIndex) => (
                  <li key={topicIndex}>{topic}</li>
                ))}
              </ul>

              <a
                className="roadmap-resource"
                href={item.resources}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore learning resources ↗
              </a>

              <button
                className={`roadmap-complete ${
                  completed.includes(item.category) ? 'completed' : ''
                }`}
                onClick={() => toggleCompleted(item.category)}
              >
                {completed.includes(item.category)
                  ? '✓ Completed'
                  : 'Mark as Completed'}
              </button>

            </div>
          ))}
        </div>

        <div className="roadmap-footer">
          <h2>Keep learning and improving!</h2>
          <p>
            Work through the recommended topics, practise regularly and
            retake your assessment to measure your progress.
          </p>
          <button onClick={() => navigate('/skill-assessment')}>
            Retake Assessment
          </button>
        </div>

      </div>
    </div>
  );
}

export default LearningRoadmap;
