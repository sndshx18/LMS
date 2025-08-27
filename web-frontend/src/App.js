import React from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './PrivateRoute';
import Login from './components/Login';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import Profile from './components/Profile';
import About from './components/About';
import Contact from './components/Contact';

const App = () => (
  <AuthProvider>
    <Router>
      <Switch>
        <Route path="/login" component={Login} />
        <PrivateRoute path="/" exact component={BookList} />
        <PrivateRoute path="/books" component={BookList} />
        <PrivateRoute path="/add-book" component={BookForm} roles={['librarian']} />
        <PrivateRoute path="/edit-book/:id" component={BookForm} roles={['librarian']} />
        <PrivateRoute path="/profile" component={Profile} />
        <PrivateRoute path="/about" component={About} />
        <PrivateRoute path="/contact" component={Contact} />
        <Redirect to="/login" />
      </Switch>
    </Router>
  </AuthProvider>
);

export default App;