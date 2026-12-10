import React from 'react';
import {BrowserRouter} from 'react-router-dom';

// styles
import '../stylesheets/app.scss';

// component
import Route from './settings/route';

const App: React.FC = () => {
	// use effects
	React.useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<div id='GArveyApp'>
			<BrowserRouter>
				<Route />
			</BrowserRouter>
		</div>
	);
};

export default App;
