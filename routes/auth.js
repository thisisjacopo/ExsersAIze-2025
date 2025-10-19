const express = require('express');
const bcrypt = require('bcrypt');

const User = require('../models/user');
const Routine = require('../models/routine');

const router = express.Router();
const bcryptSalt = 10;

router.get('/signup', (req, res, next) => {
  res.render('auth/signup', {
    errorMessage: ''
  });
});

router.post("/signup", async (req, res, next) => {
  const usernameInput = req.body.username;
  const emailInput = req.body.email;
  const passwordInput = req.body.password;

  if (emailInput === "" || passwordInput === "") {
    res.render("auth/signup", {
      errorMessage: "Enter both email and password to sign up.",
    });
    return;
  }

  try {
    const existingUser = await User.findOne({
      $or: [{ email: emailInput }, { username: usernameInput }]
    });

    if (existingUser) {
      res.render("auth/signup", {
        errorMessage: `The email or username ${usernameInput} already exist in our database, please try again.`,
      });
      return;
    }

    const salt = bcrypt.genSaltSync(bcryptSalt);
    const hashedPass = bcrypt.hashSync(passwordInput, salt);
    
    const userSubmission = {
      username: usernameInput,
      email: emailInput,
      password: hashedPass
    };

    const user = await User.create(userSubmission);
    
    const routine = {
      user: user._id,
      name: 'My first Routine',
      exercises: [],
      description: ''
    };

    const newRoutine = await Routine.create(routine);
    const updatedUser = await User.findByIdAndUpdate(
      user._id, 
      { $push: { routines: newRoutine._id } }, 
      { new: true }
    );
    
    req.session.currentUser = updatedUser;
    res.redirect("/main");
  } catch (err) {
    console.error('Signup error:', err);
    res.render("auth/signup", {
      errorMessage: "Something went wrong. Try again later.",
    });
  }
});
router.get('/login', (req, res, next) => {
    res.render('auth/login', {
      errorMessage: ''
    });
  });

router.post('/login', async (req, res, next) => {
  const emailInput = req.body.email;
  const passwordInput = req.body.password;

  if (emailInput === '' || passwordInput === '') {
    res.render('auth/login', {
      errorMessage: 'Enter both email and password to log in.'
    });
    return;
  }

  try {
    const theUser = await User.findOne({ email: emailInput });
    
    if (!theUser) {
      res.render('auth/login', {
        errorMessage: `There isn't an account with email ${emailInput}.`
      });
      return;
    }

    if (!bcrypt.compareSync(passwordInput, theUser.password)) {
      res.render('auth/login', {
        errorMessage: 'Invalid password.'
      });
      return;
    }

    // Check if user has routines
    const userWithRoutines = await User.findById(theUser._id).populate('routines');
    
    req.session.currentUser = theUser;
    
    // If no routines, redirect to profile to create first routine
    if (!userWithRoutines.routines || userWithRoutines.routines.length === 0) {
      res.redirect('/personal/profile');
    } else {
      res.redirect('/main');
    }
  } catch (err) {
    console.error('Login error:', err);
    res.render('auth/login', {
      errorMessage: 'Something went wrong. Try again later.'
    });
  }
});

  router.get('/logout', (req, res, next) => {
    if (!req.session.currentUser) {
      res.redirect('/main');
      return;
    }
  
    req.session.destroy((err) => {
      if (err) {
        next(err);
        return;
      }
  
      res.redirect('/main');
    });
  });
    

module.exports = router;