
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SkillAssessment.css';

const questionBank = {
  'Software Developer': [
    { category: 'Programming Fundamentals', difficulty: 'Easy', question: 'Which Python keyword defines a function?', options: ['function', 'def', 'define', 'fun'], answer: 'def' },
    { category: 'Programming Fundamentals', difficulty: 'Easy', question: 'Which data type stores True or False?', options: ['String', 'Integer', 'Boolean', 'Float'], answer: 'Boolean' },
    { category: 'Programming Fundamentals', difficulty: 'Medium', question: 'What will len("SkillScan") return?', options: ['8', '9', '10', '7'], answer: '9' },
    { category: 'Data Structures', difficulty: 'Easy', question: 'Which data structure follows LIFO?', options: ['Queue', 'Stack', 'Tree', 'Graph'], answer: 'Stack' },
    { category: 'Data Structures', difficulty: 'Medium', question: 'Which data structure is best suited for a printer queue?', options: ['Stack', 'Queue', 'Tree', 'Graph'], answer: 'Queue' },
    { category: 'Data Structures', difficulty: 'Hard', question: 'What is the average lookup time of a hash table?', options: ['O(n)', 'O(n²)', 'O(1)', 'O(log n)'], answer: 'O(1)' },
    { category: 'OOP Concepts', difficulty: 'Easy', question: 'Which OOP concept allows a child class to reuse a parent class?', options: ['Inheritance', 'Encapsulation', 'Abstraction', 'Compilation'], answer: 'Inheritance' },
    { category: 'OOP Concepts', difficulty: 'Medium', question: 'Which concept hides internal data and controls access?', options: ['Inheritance', 'Encapsulation', 'Iteration', 'Recursion'], answer: 'Encapsulation' },
    { category: 'OOP Concepts', difficulty: 'Hard', question: 'When different classes provide their own implementation of the same method, what is this called?', options: ['Polymorphism', 'Compilation', 'Iteration', 'Sorting'], answer: 'Polymorphism' },
    { category: 'Problem Solving', difficulty: 'Easy', question: 'Which statement is used to repeat code while a condition is true?', options: ['if', 'while', 'break', 'return'], answer: 'while' },
    { category: 'Problem Solving', difficulty: 'Medium', question: 'What is the time complexity of binary search on a sorted array?', options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'], answer: 'O(log n)' },
    { category: 'Problem Solving', difficulty: 'Hard', question: 'A function calculates a value but does not return it. What happens in Python?', options: ['It automatically prints the value', 'It returns None by default', 'It becomes a loop', 'It causes an automatic restart'], answer: 'It returns None by default' }
  ],

  'Data Scientist': [
    { category: 'Python', difficulty: 'Easy', question: 'Which Python library is commonly used for data analysis?', options: ['Pandas', 'Flask', 'Django', 'Pygame'], answer: 'Pandas' },
    { category: 'Python', difficulty: 'Medium', question: 'Which Pandas function displays the first five rows of a DataFrame?', options: ['tail()', 'head()', 'read()', 'show()'], answer: 'head()' },
    { category: 'Python', difficulty: 'Hard', question: 'Which library is commonly used for numerical array operations in Python?', options: ['NumPy', 'Flask', 'Tkinter', 'BeautifulSoup'], answer: 'NumPy' },
    { category: 'Statistics', difficulty: 'Easy', question: 'What is the average of 2, 4 and 6?', options: ['2', '3', '4', '6'], answer: '4' },
    { category: 'Statistics', difficulty: 'Medium', question: 'Which measure represents the middle value in ordered data?', options: ['Mean', 'Median', 'Mode', 'Range'], answer: 'Median' },
    { category: 'Statistics', difficulty: 'Hard', question: 'What does standard deviation measure?', options: ['Data spread around the mean', 'The largest value only', 'Number of columns', 'Total number of records'], answer: 'Data spread around the mean' },
    { category: 'Data Analysis', difficulty: 'Easy', question: 'Which chart is useful for showing the distribution of numerical data?', options: ['Histogram', 'Flowchart', 'Network diagram', 'Timeline'], answer: 'Histogram' },
    { category: 'Data Analysis', difficulty: 'Medium', question: 'What is the main purpose of data cleaning?', options: ['Increase file size', 'Remove errors and inconsistencies', 'Delete all records', 'Change every value to zero'], answer: 'Remove errors and inconsistencies' },
    { category: 'Data Analysis', difficulty: 'Hard', question: 'A dataset contains several missing age values. What is a sensible first step?', options: ['Ignore the entire dataset', 'Examine the missing values and decide how to handle them', 'Replace every value with zero', 'Delete all columns'], answer: 'Examine the missing values and decide how to handle them' },
    { category: 'SQL', difficulty: 'Easy', question: 'Which SQL command retrieves data from a table?', options: ['INSERT', 'UPDATE', 'SELECT', 'DELETE'], answer: 'SELECT' },
    { category: 'SQL', difficulty: 'Medium', question: 'Which SQL clause filters grouped results?', options: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], answer: 'HAVING' },
    { category: 'SQL', difficulty: 'Hard', question: 'Which SQL JOIN returns only rows with matching values in both tables?', options: ['LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'FULL JOIN'], answer: 'INNER JOIN' }
  ],

  'AI Engineer': [
    { category: 'Python', difficulty: 'Easy', question: 'Which language is widely used in AI development?', options: ['Python', 'HTML', 'CSS', 'XML'], answer: 'Python' },
    { category: 'Python', difficulty: 'Medium', question: 'Which Python library is commonly used to build machine learning models?', options: ['Scikit-learn', 'Flask', 'Pygame', 'Tkinter'], answer: 'Scikit-learn' },
    { category: 'Python', difficulty: 'Hard', question: 'Which Python library is widely used to build deep learning models?', options: ['TensorFlow', 'BeautifulSoup', 'Requests', 'OpenPyXL'], answer: 'TensorFlow' },
    { category: 'Artificial Intelligence', difficulty: 'Easy', question: 'What does AI stand for?', options: ['Automated Internet', 'Artificial Intelligence', 'Advanced Information', 'Applied Integration'], answer: 'Artificial Intelligence' },
    { category: 'Artificial Intelligence', difficulty: 'Medium', question: 'Which field focuses on enabling computers to understand human language?', options: ['Computer Networking', 'Natural Language Processing', 'File Management', 'Web Hosting'], answer: 'Natural Language Processing' },
    { category: 'Artificial Intelligence', difficulty: 'Hard', question: 'An AI system identifies objects in a photograph. Which task is it performing?', options: ['Image Classification', 'File Compression', 'Database Sorting', 'Text Formatting'], answer: 'Image Classification' },
    { category: 'Machine Learning', difficulty: 'Easy', question: 'Which type of learning uses labelled training data?', options: ['Unsupervised Learning', 'Supervised Learning', 'Reinforcement Learning', 'Random Learning'], answer: 'Supervised Learning' },
    { category: 'Machine Learning', difficulty: 'Medium', question: 'Which algorithm is commonly used for classification?', options: ['K-Nearest Neighbors', 'Bubble Sort', 'Binary Search', 'Merge Sort'], answer: 'K-Nearest Neighbors' },
    { category: 'Machine Learning', difficulty: 'Hard', question: 'What is overfitting?', options: ['A model performs well on training data but poorly on new data', 'A model has no training data', 'A model always gives the same output', 'A model uses too little memory'], answer: 'A model performs well on training data but poorly on new data' },
    { category: 'Deep Learning and Mathematics', difficulty: 'Easy', question: 'Which mathematical operation is commonly used in neural networks?', options: ['Matrix multiplication', 'File compression', 'Sorting', 'Text formatting'], answer: 'Matrix multiplication' },
    { category: 'Deep Learning and Mathematics', difficulty: 'Medium', question: 'What is the purpose of an activation function?', options: ['Add non-linearity to a neural network', 'Store database records', 'Increase image size', 'Delete training data'], answer: 'Add non-linearity to a neural network' },
    { category: 'Deep Learning and Mathematics', difficulty: 'Hard', question: 'Which neural network architecture is commonly used for image recognition?', options: ['CNN', 'SQL', 'HTML', 'FTP'], answer: 'CNN' }
  ],

  'Web Developer': [
    { category: 'HTML', difficulty: 'Easy', question: 'What does HTML stand for?', options: ['HyperText Markup Language', 'HighText Machine Language', 'Hyper Transfer Main Language', 'Home Tool Markup Language'], answer: 'HyperText Markup Language' },
    { category: 'HTML', difficulty: 'Medium', question: 'Which HTML element creates a hyperlink?', options: ['link', 'a', 'href', 'url'], answer: 'a' },
    { category: 'HTML', difficulty: 'Hard', question: 'Which HTML attribute provides alternative text for an image?', options: ['title', 'src', 'alt', 'href'], answer: 'alt' },
    { category: 'CSS', difficulty: 'Easy', question: 'Which CSS property changes text colour?', options: ['font-size', 'color', 'background', 'display'], answer: 'color' },
    { category: 'CSS', difficulty: 'Medium', question: 'Which CSS layout system is useful for arranging items in one direction?', options: ['Flexbox', 'SQL', 'DOM', 'HTTP'], answer: 'Flexbox' },
    { category: 'CSS', difficulty: 'Hard', question: 'Which CSS property controls the space between an element and its border?', options: ['margin', 'padding', 'outline', 'font'], answer: 'padding' },
    { category: 'JavaScript', difficulty: 'Easy', question: 'Which keyword declares a block-scoped variable that can be reassigned?', options: ['const', 'let', 'static', 'define'], answer: 'let' },
    { category: 'JavaScript', difficulty: 'Medium', question: 'What does === check in JavaScript?', options: ['Value only', 'Value and type', 'Variable name only', 'Object size'], answer: 'Value and type' },
    { category: 'JavaScript', difficulty: 'Hard', question: 'Which method converts a JSON string into a JavaScript object?', options: ['JSON.stringify()', 'JSON.parse()', 'JSON.convert()', 'JSON.object()'], answer: 'JSON.parse()' },
    { category: 'React', difficulty: 'Easy', question: 'What is React mainly used for?', options: ['Building user interfaces', 'Managing computer hardware', 'Creating operating systems', 'Writing database queries'], answer: 'Building user interfaces' },
    { category: 'React', difficulty: 'Medium', question: 'What is the purpose of React useState?', options: ['Manage component state', 'Create CSS files', 'Connect a domain', 'Write SQL queries'], answer: 'Manage component state' },
    { category: 'React', difficulty: 'Hard', question: 'Why are keys used when rendering lists in React?', options: ['Identify list elements between renders', 'Change the website title', 'Create database tables', 'Add CSS animations'], answer: 'Identify list elements between renders' }
  ],

  'Cybersecurity Analyst': [
    { category: 'Networking', difficulty: 'Easy', question: 'What does IP stand for?', options: ['Internet Protocol', 'Internal Program', 'Information Process', 'Internet Provider'], answer: 'Internet Protocol' },
    { category: 'Networking', difficulty: 'Medium', question: 'Which protocol is used for secure web browsing?', options: ['HTTP', 'HTTPS', 'FTP', 'SMTP'], answer: 'HTTPS' },
    { category: 'Networking', difficulty: 'Hard', question: 'What is the primary purpose of DNS?', options: ['Translate domain names into IP addresses', 'Encrypt every file', 'Block all internet traffic', 'Create user accounts'], answer: 'Translate domain names into IP addresses' },
    { category: 'Security Fundamentals', difficulty: 'Easy', question: 'Which of these is a strong password?', options: ['123456', 'Your name', 'A long, unique combination of characters', 'Your birth date'], answer: 'A long, unique combination of characters' },
    { category: 'Security Fundamentals', difficulty: 'Medium', question: 'What is phishing?', options: ['A method of data backup', 'A deceptive attempt to steal sensitive information', 'A programming language', 'A network cable'], answer: 'A deceptive attempt to steal sensitive information' },
    { category: 'Security Fundamentals', difficulty: 'Hard', question: 'What does the principle of least privilege mean?', options: ['Give everyone administrator access', 'Give users only the access they need', 'Disable all user accounts', 'Share passwords with everyone'], answer: 'Give users only the access they need' },
    { category: 'Linux', difficulty: 'Easy', question: 'Which Linux command lists files in a directory?', options: ['ls', 'pwd', 'cd', 'mkdir'], answer: 'ls' },
    { category: 'Linux', difficulty: 'Medium', question: 'Which Linux command changes file permissions?', options: ['chmod', 'grep', 'echo', 'cat'], answer: 'chmod' },
    { category: 'Linux', difficulty: 'Hard', question: 'Which command searches for matching text inside files?', options: ['grep', 'mkdir', 'touch', 'clear'], answer: 'grep' },
    { category: 'Threat Detection', difficulty: 'Easy', question: 'What is malware?', options: ['Malicious software', 'A type of keyboard', 'A programming language', 'A backup device'], answer: 'Malicious software' },
    { category: 'Threat Detection', difficulty: 'Medium', question: 'What is the main purpose of a firewall?', options: ['Monitor and control network traffic', 'Increase screen brightness', 'Create documents', 'Compress files'], answer: 'Monitor and control network traffic' },
    { category: 'Threat Detection', difficulty: 'Hard', question: 'A computer suddenly sends unusual amounts of network traffic. What should a security analyst do first?', options: ['Ignore the activity', 'Investigate the traffic and check for suspicious activity', 'Delete all user accounts', 'Turn off every security control'], answer: 'Investigate the traffic and check for suspicious activity' }
  ],

  'Cloud Engineer': [
    { category: 'Cloud Fundamentals', difficulty: 'Easy', question: 'What is cloud computing?', options: ['Using computing resources over the internet', 'Storing data only on paper', 'A type of keyboard', 'A programming language'], answer: 'Using computing resources over the internet' },
    { category: 'Cloud Fundamentals', difficulty: 'Medium', question: 'Which of these is a cloud service provider?', options: ['AWS', 'HTML', 'CSS', 'Python'], answer: 'AWS' },
    { category: 'Cloud Fundamentals', difficulty: 'Hard', question: 'What is the main benefit of cloud elasticity?', options: ['Resources can adjust to changing demand', 'Data must stay on one computer', 'Servers cannot be changed', 'Internet access is removed'], answer: 'Resources can adjust to changing demand' },
    { category: 'Networking', difficulty: 'Easy', question: 'What does DNS do?', options: ['Converts domain names into IP addresses', 'Deletes network files', 'Creates passwords', 'Compresses images'], answer: 'Converts domain names into IP addresses' },
    { category: 'Networking', difficulty: 'Medium', question: 'What is the purpose of a load balancer?', options: ['Distribute traffic across multiple servers', 'Store passwords', 'Create HTML pages', 'Remove operating systems'], answer: 'Distribute traffic across multiple servers' },
    { category: 'Networking', difficulty: 'Hard', question: 'What does a virtual private cloud provide?', options: ['A logically isolated network in a cloud environment', 'A physical keyboard', 'A public social media account', 'A local text editor'], answer: 'A logically isolated network in a cloud environment' },
    { category: 'Cloud Services', difficulty: 'Easy', question: 'What does IaaS stand for?', options: ['Infrastructure as a Service', 'Internet as a System', 'Information as a Software', 'Integration as a Service'], answer: 'Infrastructure as a Service' },
    { category: 'Cloud Services', difficulty: 'Medium', question: 'Which cloud service model provides a platform for application development?', options: ['IaaS', 'PaaS', 'SaaS', 'LAN'], answer: 'PaaS' },
    { category: 'Cloud Services', difficulty: 'Hard', question: 'What is cloud auto-scaling?', options: ['Automatically adjusting resources based on demand', 'Deleting all cloud resources', 'Changing the computer wallpaper', 'Disabling network access'], answer: 'Automatically adjusting resources based on demand' },
    { category: 'DevOps and Linux', difficulty: 'Easy', question: 'Which Linux command displays the current directory?', options: ['ls', 'pwd', 'mkdir', 'touch'], answer: 'pwd' },
    { category: 'DevOps and Linux', difficulty: 'Medium', question: 'What is the main purpose of CI/CD?', options: ['Automate software integration and delivery', 'Manually copy every file', 'Design website logos', 'Create database passwords'], answer: 'Automate software integration and delivery' },
    { category: 'DevOps and Linux', difficulty: 'Hard', question: 'Why are containers useful in application deployment?', options: ['They package applications with their dependencies', 'They remove the need for software', 'They replace all databases', 'They prevent applications from running'], answer: 'They package applications with their dependencies' }
  ]
};

function SkillAssessment() {
  const navigate = useNavigate();

  const selectedCareer = localStorage.getItem('selectedCareer');
  const questions = questionBank[selectedCareer] || [];

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);

  if (!selectedCareer || questions.length === 0) {
    return (
      <div className="assessment-container">
        <div className="assessment-card">
          <h2>Please select a career first.</h2>
          <button
            className="next-button"
            onClick={() => navigate('/career-selection')}
          >
            Select Career
          </button>
        </div>
      </div>
    );
  }

  const question = questions[current];

  const score = questions.filter(
    (q, index) => answers[index] === q.answer
  ).length;

  const categoryScores = [...new Set(
    questions.map(q => q.category)
  )].map(category => {
    const categoryQuestions = questions
      .map((q, index) => ({ ...q, index }))
      .filter(q => q.category === category);

    const correct = categoryQuestions.filter(
      q => answers[q.index] === q.answer
    ).length;

    return {
      category,
      correct,
      total: categoryQuestions.length,
      percentage: Math.round(
        (correct / categoryQuestions.length) * 100
      )
    };
  });

  const difficultyScores = ['Easy', 'Medium', 'Hard'].map(level => {
    const levelQuestions = questions
      .map((q, index) => ({ ...q, index }))
      .filter(q => q.difficulty === level);

    const correct = levelQuestions.filter(
      q => answers[q.index] === q.answer
    ).length;

    return {
      level,
      correct,
      total: levelQuestions.length
    };
  });

  const getPerformance = percentage => {
    if (percentage >= 75) {
      return { level: 'Strong', emoji: '🌟' };
    }

    if (percentage >= 50) {
      return { level: 'Developing', emoji: '📈' };
    }

    return { level: 'Needs Practice', emoji: '📌' };
  };

  const strengths = categoryScores.filter(
    item => item.percentage >= 75
  );

  const developing = categoryScores.filter(
    item => item.percentage >= 50 && item.percentage < 75
  );

  const needsPractice = categoryScores.filter(
    item => item.percentage < 50
  );

  // Save result in MongoDB and create notification
  const saveResult = async () => {
    const loggedInUser = JSON.parse(
      localStorage.getItem('user') || 'null'
    );

    const studentId = loggedInUser?.id || loggedInUser?._id;

    if (!studentId) {
      alert('Student ID not found. Please login again.');
      return false;
    }

    const result = {
      career: selectedCareer,
      score,
      total: questions.length,
      percentage: Math.round((score / questions.length) * 100),
      categoryScores,
      difficultyScores,
      strengths: strengths.map(item => item.category),
      developing: developing.map(item => item.category),
      needsPractice: needsPractice.map(item => item.category),
      completedAt: new Date().toISOString()
    };

    try {
      setSaving(true);

      const response = await fetch(
        'http://localhost:5000/api/assessments/save',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            studentId,
            ...result
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save result');
      }

      localStorage.setItem(
        'assessmentResult',
        JSON.stringify(result)
      );

      // Create a new notification
      const newNotification = {
        id: Date.now(),
        title: 'Assessment Completed',
        message: `Your ${selectedCareer} assessment has been completed. You scored ${result.percentage}%.`,
        date: new Date().toISOString(),
        read: false
      };

      const existingNotifications = JSON.parse(
        localStorage.getItem('skillscanNotifications') || '[]'
      );

      localStorage.setItem(
        'skillscanNotifications',
        JSON.stringify([
          newNotification,
          ...existingNotifications
        ])
      );

      // Tell the dashboard to refresh notifications
      window.dispatchEvent(
        new Event('skillscan:notification')
      );

      alert('Assessment result saved successfully!');

      return true;

    } catch (error) {
      console.error('Assessment save error:', error);
      alert('Unable to save assessment result: ' + error.message);
      return false;

    } finally {
      setSaving(false);
    }
  };

  const handleNext = async () => {
    if (!answers[current] || saving) {
      return;
    }

    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      const saved = await saveResult();

      if (saved) {
        setFinished(true);
      }
    }
  };

  const handleRetake = () => {
    setCurrent(0);
    setAnswers({});
    setFinished(false);
  };

  if (finished) {
    const overallPercentage = Math.round(
      (score / questions.length) * 100
    );

    const overallPerformance = getPerformance(overallPercentage);

    return (
      <div className="assessment-container">
        <div className="assessment-card result-card">

          <h1>Assessment Completed!</h1>

          <h2>{score} / {questions.length}</h2>

          <h3>{overallPercentage}%</h3>

          <p>Your {selectedCareer} assessment result</p>

          <h3>
            {overallPerformance.emoji} Overall Performance:
            {' '}{overallPerformance.level}
          </h3>

          <h3>Skill-wise Performance</h3>

          {categoryScores.map(item => {
            const performance = getPerformance(item.percentage);

            return (
              <div className="category-result" key={item.category}>
                <p>{item.category}</p>
                <strong>
                  {item.correct} / {item.total}
                  {' '}({item.percentage}%)
                </strong>
                <p>
                  {performance.emoji} {performance.level}
                </p>
              </div>
            );
          })}

          <h3>Difficulty-wise Performance</h3>

          {difficultyScores.map(item => (
            <div className="category-result" key={item.level}>
              <p>{item.level}</p>
              <strong>
                {item.correct} / {item.total}
              </strong>
            </div>
          ))}

          <h3>Your Strengths</h3>

          {strengths.length > 0 ? (
            strengths.map(item => (
              <p key={item.category}>
                {item.category} ({item.percentage}%)
              </p>
            ))
          ) : (
            <p>
              Keep practising. You will identify stronger areas
              as you improve.
            </p>
          )}

          <h3>Developing Skills</h3>

          {developing.length > 0 ? (
            developing.map(item => (
              <p key={item.category}>
                {item.category} ({item.percentage}%)
              </p>
            ))
          ) : (
            <p>No categories in this range yet.</p>
          )}

          <h3>Areas Needing Practice</h3>

          {needsPractice.length > 0 ? (
            needsPractice.map(item => (
              <p key={item.category}>
                {item.category} ({item.percentage}%)
              </p>
            ))
          ) : (
            <p>
              Excellent! No categories currently need extra practice.
            </p>
          )}

          <button
            className="next-button"
            onClick={handleRetake}
          >
            Retake Assessment
          </button>

          <button
            className="next-button"
            onClick={() => navigate('/dashboard')}
          >
            Back to Dashboard
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="assessment-container">
      <div className="assessment-card">

        <h1>{selectedCareer} Assessment</h1>

        <p>
          Test your skills required for becoming a {selectedCareer}.
        </p>

        <div className="assessment-progress">
          Question {current + 1} of {questions.length}
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${((current + 1) / questions.length) * 100}%`
            }}
          />
        </div>

        <span className="difficulty">
          {question.difficulty}
        </span>

        <p className="category">
          {question.category}
        </p>

        <h2>{question.question}</h2>

        <div className="options-list">
          {question.options.map(option => (
            <button
              key={option}
              className={`option-button ${
                answers[current] === option ? 'selected' : ''
              }`}
              onClick={() => {
                setAnswers(prev => ({
                  ...prev,
                  [current]: option
                }));
              }}
            >
              {option}
            </button>
          ))}
        </div>

        <button
          className="next-button"
          disabled={!answers[current] || saving}
          onClick={handleNext}
        >
          {saving
            ? 'Saving Result...'
            : current === questions.length - 1
              ? 'Finish Assessment'
              : 'Next Question'}
        </button>

      </div>
    </div>
  );
}

export default SkillAssessment;
