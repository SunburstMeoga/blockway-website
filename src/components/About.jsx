import { useTranslation } from 'react-i18next';

function About() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">About This Project</h1>
          
          <div className="prose max-w-none">
            <p className="text-lg text-gray-600 mb-4">
              This is a React + Vite frontend project with the following features:
            </p>
            
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6">
              <li>React (without TypeScript)</li>
              <li>Vite for fast development</li>
              <li>Tailwind CSS 3.x for styling</li>
              <li>React Router for navigation</li>
              <li>Zustand for state management</li>
              <li>i18next for internationalization</li>
              <li>Yarn package manager</li>
            </ul>
            
            <div className="mt-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Language Settings</h2>
              <div className="flex space-x-4">
                <button
                  onClick={() => changeLanguage('en')}
                  className={`px-4 py-2 rounded ${
                    i18n.language === 'en'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => changeLanguage('zh')}
                  className={`px-4 py-2 rounded ${
                    i18n.language === 'zh'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  中文
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
