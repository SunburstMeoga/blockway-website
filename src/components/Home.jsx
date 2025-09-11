import { useTranslation } from 'react-i18next';
import useStore from '../store';

function Home() {
  const { t } = useTranslation();
  const { count, increment, decrement, reset } = useStore();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        <div className="p-8">
          <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
            {t('welcome')}
          </div>
          <p className="mt-2 text-gray-500">
            {t('description')}
          </p>
          
          <div className="mt-6">
            <div className="text-2xl font-bold text-gray-900 mb-4">
              {t('count', { count })}
            </div>
            
            <div className="flex space-x-4">
              <button
                onClick={increment}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                +
              </button>
              <button
                onClick={decrement}
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
              >
                -
              </button>
              <button
                onClick={reset}
                className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
              >
                Reset
              </button>
            </div>
          </div>
          
          <p className="mt-6 text-sm text-gray-600">
            {t('clickToIncrement')}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
