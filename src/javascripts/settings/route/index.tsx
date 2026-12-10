import * as React from 'react';
import {Route, Routes as Switch} from 'react-router-dom';

// pages
import Home from '../../pages/home';
import NoMatch from '../../pages/no-match';

export default function Routes() {
  return (
    <Switch>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<NoMatch />} />
    </Switch>
  );
}
