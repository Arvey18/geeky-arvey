import React from 'react';
import {describe, expect, it} from 'vitest';
import {render, screen} from '@testing-library/react';
import App from './app';

describe('App', () => {
	it('renders the 404 page for unknown routes', async () => {
		window.history.pushState({}, '', '/does-not-exist');
		render(<App />);
		expect(await screen.findByText('Page Not Found!')).toBeInTheDocument();
	});

	it('renders the home page sections', async () => {
		window.history.pushState({}, '', '/');
		const {container} = render(<App />);
		expect(container.querySelector('#home')).toBeInTheDocument();
		// Sections are lazy-loaded, so give them time to appear.
		const buttons = await screen.findAllByRole('button', {name: 'Contact Me'}, {timeout: 10000});
		expect(buttons.length).toBeGreaterThan(0);
		expect(screen.getByRole('heading', {name: 'Contact Me'})).toBeInTheDocument();
	}, 15000);
});
