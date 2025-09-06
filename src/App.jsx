import { Fragment } from 'react';

// Components
import Hero from './components/Hero';
import HowItWorks from './components/work';

const App = () => {
    return (
        <Fragment>
            <div className='min-h-screen bg-white'>
                <Hero />
                <HowItWorks />
            </div>
        </Fragment>
    );
};

export default App;