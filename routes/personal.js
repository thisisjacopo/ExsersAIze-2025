const express = require('express');
const router = express.Router();
const Routine = require('../models/routine.js');
const User = require('../models/user');
const Exercise = require('../models/exercise');
const uploadCloud = require('../config/cloudinary.js');

// Middleware to check if user is logged in
router.use((req, res, next) => {
  if (req.session.currentUser) {
    next();
    return;
  }
  res.redirect('/auth/login');
});

// Profile page route
router.get('/profile', async (req, res, next) => {
  try {
    const userId = req.session.currentUser._id;
    
    // Get user and populate routines
    const user1 = await User.findById(userId).populate('routines');
    
    // Get routines directly and populate exercises
    const routines = await Routine.find({ user: userId }).populate('exercises');
    
    res.render('personal/profile', {
      routines: routines,
      user1: user1
    });
  } catch (error) {
    console.error('Profile route error:', error);
    res.render('personal/profile', {
      routines: [],
      user1: req.session.currentUser
    });
  }
});

// Profile edit form route
router.get('/edit', function (req, res, next) {
  let query = {
    user: req.session.currentUser._id
  }
  let user1;
  User.findById(req.session.currentUser._id)
    .then(user => {
      user1 = user;
      return Routine.find(query).populate('user');
    })
    .then(routines => res.render('personal/edit', {
      routines,
      user1
    }))
    .catch(error => console.error('Edit route error:', error));
});

// Add routine form route
router.get('/addroutine', (req, res, next) => {
  res.render('personal/addroutine');
});

// Create new routine route
router.post('/addroutine', async (req, res) => {
  try {
    const name = req.body.routineValue;
    const userId = req.session.currentUser._id;
    
    if (!name || name.trim() === '') {
      // Handle both AJAX and form submissions
      if (req.headers['content-type'] && req.headers['content-type'].includes('application/json')) {
        return res.status(400).json({ error: 'Routine name is required' });
      } else {
        return res.redirect('/personal/addroutine?error=name_required');
      }
    }
    
    const newRoutine = await Routine.create({
      user: userId,
      name: name.trim(),
      exercises: [],
      description: ''
    });
    
    await User.findByIdAndUpdate(
      userId,
      { $push: { routines: newRoutine._id } },
      { new: true }
    );
    
    // Handle both AJAX and form submissions
    if (req.headers['content-type'] && req.headers['content-type'].includes('application/json')) {
      res.json({ routine: newRoutine });
    } else {
      res.redirect('/personal/profile');
    }
    
  } catch (err) {
    console.error('Error creating routine:', err);
    
    // Handle both AJAX and form submissions
    if (req.headers['content-type'] && req.headers['content-type'].includes('application/json')) {
      res.status(500).json({ error: 'Failed to create routine' });
    } else {
      res.redirect('/personal/addroutine?error=creation_failed');
    }
  }
});

// Move exercise between routines
router.get('/:routineId/move/:exerciseId/to/:targetRoutineId', (req, res, next) => {
  let {routineId, exerciseId, targetRoutineId} = req.params;

  Promise.all([
    Routine.findByIdAndUpdate(routineId, { $pull: { exercises: exerciseId }}),
    Routine.findByIdAndUpdate(targetRoutineId, {$push: { exercises: exerciseId }})
  ])
  .then((updatedRoutines) => {
    const sourceRoutine = updatedRoutines[0];
    const targetRoutine = updatedRoutines[1];
    res.status(202).send();
  })
  .catch(err => {
    console.error('Move exercise error:', err);
    res.status(500).send();
  });
});

// Add exercise to routine
router.get('/add/:exerciseId/:routineId', (req, res, next) => {
  let {
    exerciseId,
    routineId
  } = req.params;
  Routine.findByIdAndUpdate({
      _id: routineId
    }, {
      $push: {
        exercises: exerciseId
      }
    })
    .then(result => res.json(result))
    .catch(err => console.error('Add exercise error:', err));
});

// View routine details
router.get('/routine/:id', (req, res, next) => {
  let routineId = req.params.id;
  Routine.findById(routineId)
    .populate('exercises')
    .then(routine => {
      User.findById(req.session.currentUser._id)
        .populate('routines')
        .then(user => {
          user.routines = user.routines.filter(x => x._id != routineId);
          res.render('personal/routine', {
            user,
            routine
          });
        })
        .catch(err => console.error('Routine view error:', err));
    });
});

// Delete routine
router.get('/:id/delete', (req, res, next) => {
  const user = req.session.currentUser._id;
  const routineId = req.params.id;
  Routine.findByIdAndDelete(routineId)
    .then(routine => {
      return User.findByIdAndUpdate({
        _id: user
      }, {
        $pull: {
          routines: routineId
        }
      });
    })
    .then(() => res.redirect('/personal/profile'))
    .catch(err => console.error('Delete routine error:', err));
});

// Delete exercise from routine
router.get('/:routineId/exercise/:exerciseId/delete', (req, res, next) => {
  const routineId = req.params.routineId;
  const exerciseId = req.params.exerciseId;
  Routine.findByIdAndUpdate(routineId, {
      $pull: {
        exercises: exerciseId
      }
    })
    .then(() => res.redirect('/personal/profile'))
    .catch(err => console.error('Delete exercise error:', err));
});

// Profile edit route with file upload
router.post('/:id/edit', uploadCloud.single('photo'), async (req, res, next) => {
  try {
    let imgPath;
    let imgName;
    const { username, email } = req.body;
    
    // Use uploaded image or keep existing one
    if (req.file !== undefined) {
      imgPath = req.file.path;
      imgName = req.file.originalname;
    } else {
      imgPath = req.session.currentUser.imgPath;
      imgName = req.session.currentUser.imgName;
    }
    
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          username,
          email,
          imgPath,
          imgName
        }
      },
      { new: true }
    );
    
    req.session.currentUser = updatedUser;
    res.redirect('/personal/profile');
  } catch (error) {
    console.error('Error while editing profile:', error);
    res.redirect('/personal/edit?error=update_failed');
  }
});

module.exports = router;