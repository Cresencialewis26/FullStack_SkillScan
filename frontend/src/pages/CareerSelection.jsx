
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './CareerSelection.css';

function CareerSelection() {
  const [selectedCareer, setSelectedCareer] = useState(
    localStorage.getItem('selectedCareer') || ''
  );

  const navigate = useNavigate();

  const careers = [
    {
      name: 'Software Developer',
      icon: '💻',
      description: 'Build applications, websites and software.',
      skills: 'Python, Java, C++, Problem Solving'
    },
    {
      name: 'Data Scientist',
      icon: '📊',
      description: 'Analyze data and discover useful insights.',
      skills: 'Python, Statistics, SQL, Data Analysis'
    },
    {
      name: 'AI Engineer',
      icon: '🤖',
      description: 'Develop intelligent systems using AI.',
      skills: 'Python, Machine Learning, Mathematics'
    },
    {
      name: 'Web Developer',
      icon: '🌐',
      description: 'Design and develop modern websites.',
      skills: 'HTML, CSS, JavaScript, React'
    },
    {
      name: 'Cybersecurity Analyst',
      icon: '🔐',
      description: 'Protect systems and digital information.',
      skills: 'Networking, Security, Linux'
    },
    {
      name: 'Cloud Engineer',
      icon: '☁️',
      description: 'Build and manage cloud-based systems.',
      skills: 'AWS, Networking, Linux, DevOps'
    }
  ];

  const handleContinue = () => {
    if (!selectedCareer) {
      alert('Please select a career first!');
      return;
    }

    localStorage.setItem('selectedCareer', selectedCareer);
    alert('Career selected successfully!');
    navigate('/dashboard');
  };

  return (
    <div className="career-page">
      <div className="career-header">
        <Link to="/dashboard">← Back to Dashboard</Link>
        <h1>Choose Your Dream Career</h1>
        <p>
          Select a career you are interested in.
          SkillScan will help you understand the skills required.
        </p>
      </div>

      <div className="career-grid">
        {careers.map((career) => (
          <div
            key={career.name}
            className={`career-card ${
              selectedCareer === career.name ? 'selected' : ''
            }`}
            onClick={() => setSelectedCareer(career.name)}
          >
            <span className="career-icon">{career.icon}</span>
            <h2>{career.name}</h2>
            <p>{career.description}</p>
            <h4>Required Skills</h4>
            <p>{career.skills}</p>

            <button type="button">
              {selectedCareer === career.name ? '✓ Selected' : 'Select Career'}
            </button>
          </div>
        ))}
      </div>

      <div className="career-continue">
        <button onClick={handleContinue}>
          Continue →
        </button>
      </div>
    </div>
  );
}

export default CareerSelection;
