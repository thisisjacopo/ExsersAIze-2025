const express = require("express");
const router = express.Router();
const Routine = require("../models/routine.js");
const Exercise = require("../models/exercise");
const User = require("../models/user");

router.get("/", (req, res, next) => {
  res.render("home", { layout: false });
});
router.get("/main", (req, res, next) => {
  res.render("main");
});


router.get("/about", (req, res, next) => {
  res.render("about");
});

router.get("/results", (req, res, next) => {
  res.render("results");
});

// Route to reset and populate with full exercise list
router.get("/reset-exercises", async (req, res) => {
  try {
    // Clear existing exercises
    await Exercise.deleteMany({});
    console.log('Cleared existing exercises');
    
    // Add fun exercises based on available 3D objects
    const sampleExercises = [
      {
        name: "Cat Cuddle Squats",
        description: "Squats while pretending to hold your favorite cat - meow power!",
        type: "Legs",
        element: "cat",
        intensity: "Medium",
        imgPath: "/resources/cat.obj"
      },
      {
        name: "Bottle Bicep Party",
        description: "Bicep curls with water bottles - stay hydrated while getting strong!",
        type: "Arms",
        element: "bottle",
        intensity: "Medium",
        imgPath: "/resources/bottle.obj"
      },
      {
        name: "Sofa Surf Push-ups",
        description: "Inclined push-ups against your comfy sofa - Netflix and lift!",
        type: "Arms",
        element: "sofa",
        intensity: "Low",
        imgPath: "/resources/sofa.obj"
      },
      {
        name: "Table Dance Dips",
        description: "Tricep dips using your dining table - dinner prep workout!",
        type: "Arms",
        element: "table",
        intensity: "Medium",
        imgPath: "/resources/table.obj"
      },
      {
        name: "Plant Pot Lunges",
        description: "Lunges around your houseplants - get fit with your green friends!",
        type: "Legs",
        element: "plant",
        intensity: "Medium",
        imgPath: "/resources/plant.obj"
      },
      {
        name: "Garden Warrior Squats",
        description: "Deep squats while admiring your plant collection - zen strength!",
        type: "Legs",
        element: "plant2",
        intensity: "High",
        imgPath: "/resources/plant2.obj"
      },
      {
        name: "Body Mirror Challenge",
        description: "Full body stretches while checking your form - confidence building!",
        type: "Cardio",
        element: "body",
        intensity: "Low",
        imgPath: "/resources/body.obj"
      },
      {
        name: "Sofa Couch Potato Cardio",
        description: "High knees around your sofa - no more lazy days!",
        type: "Cardio",
        element: "sofa",
        intensity: "High",
        imgPath: "/resources/sofa.obj"
      },
      {
        name: "Table Top Mountain Climbers",
        description: "Mountain climbers with hands on table - kitchen workout special!",
        type: "Cardio",
        element: "table",
        intensity: "High",
        imgPath: "/resources/table.obj"
      },
      {
        name: "Bottle Juggling Jacks",
        description: "Jumping jacks while holding bottles - coordination and cardio!",
        type: "Cardio",
        element: "bottle",
        intensity: "High",
        imgPath: "/resources/bottle.obj"
      }
    ];
    
    await Exercise.insertMany(sampleExercises);
    res.json({ message: `Reset complete! Created ${sampleExercises.length} new exercises!` });
  } catch (error) {
    console.error('Error resetting exercises:', error);
    res.status(500).json({ error: 'Failed to reset exercises' });
  }
});

// Seed route to add sample exercises (remove in production)
router.get("/seed-exercises", async (req, res) => {
  try {
    // Check if exercises already exist
    const existingCount = await Exercise.countDocuments();
    if (existingCount > 0) {
      return res.json({ message: `Database already has ${existingCount} exercises` });
    }
    
    const sampleExercises = [
      // Arms Exercises
      {
        name: "Push-ups",
        description: "Classic bodyweight exercise for chest, shoulders, and triceps",
        type: "Arms",
        element: "floor",
        intensity: "Medium",
        imgPath: "/resources/pushup.jpg"
      },
      {
        name: "Table Push-ups",
        description: "Inclined push-ups using a table for easier movement",
        type: "Arms",
        element: "table",
        intensity: "Low",
        imgPath: "/resources/table-pushup.jpg"
      },
      {
        name: "Chair Dips",
        description: "Tricep dips using a sturdy chair",
        type: "Arms",
        element: "chair",
        intensity: "Medium",
        imgPath: "/resources/chair-dips.jpg"
      },
      {
        name: "Wall Push-ups",
        description: "Standing push-ups against a wall, perfect for beginners",
        type: "Arms",
        element: "wall",
        intensity: "Low",
        imgPath: "/resources/wall-pushups.jpg"
      },
      {
        name: "Bottle Bicep Curls",
        description: "Use water bottles as weights for bicep curls",
        type: "Arms",
        element: "bottle",
        intensity: "Medium",
        imgPath: "/resources/bottle-curls.jpg"
      },
      {
        name: "Book Overhead Press",
        description: "Use heavy books for shoulder strengthening",
        type: "Arms",
        element: "book",
        intensity: "Low",
        imgPath: "/resources/book-press.jpg"
      },
      
      // Legs Exercises
      {
        name: "Chair Squats",
        description: "Use a chair for support while doing squats",
        type: "Legs",
        element: "chair",
        intensity: "Low",
        imgPath: "/resources/chair-squat.jpg"
      },
      {
        name: "Wall Sits",
        description: "Isometric leg exercise using a wall",
        type: "Legs",
        element: "wall",
        intensity: "Medium",
        imgPath: "/resources/wall-sit.jpg"
      },
      {
        name: "Bodyweight Squats",
        description: "Classic squats on the floor without equipment",
        type: "Legs",
        element: "floor",
        intensity: "Medium",
        imgPath: "/resources/squats.jpg"
      },
      {
        name: "Single Leg Glute Bridges",
        description: "Glute strengthening exercise on the floor",
        type: "Legs",
        element: "floor",
        intensity: "Medium",
        imgPath: "/resources/glute-bridge.jpg"
      },
      {
        name: "Step-ups",
        description: "Use a chair or step for cardio and leg strength",
        type: "Legs",
        element: "chair",
        intensity: "Medium",
        imgPath: "/resources/step-ups.jpg"
      },
      {
        name: "Calf Raises",
        description: "Simple calf strengthening exercise",
        type: "Legs",
        element: "floor",
        intensity: "Low",
        imgPath: "/resources/calf-raises.jpg"
      },
      {
        name: "Table Leg Raises",
        description: "Use table for support during leg raises",
        type: "Legs",
        element: "table",
        intensity: "Medium",
        imgPath: "/resources/table-leg-raises.jpg"
      },
      
      // Cardio Exercises
      {
        name: "Jumping Jacks",
        description: "Full-body cardio exercise",
        type: "Cardio",
        element: "floor",
        intensity: "High",
        imgPath: "/resources/jumping-jacks.jpg"
      },
      {
        name: "Mountain Climbers",
        description: "Dynamic cardio exercise on the floor",
        type: "Cardio",
        element: "floor",
        intensity: "High",
        imgPath: "/resources/mountain-climbers.jpg"
      },
      {
        name: "High Knees",
        description: "Running in place with high knee lifts",
        type: "Cardio",
        element: "floor",
        intensity: "High",
        imgPath: "/resources/high-knees.jpg"
      },
      {
        name: "Burpees",
        description: "Full-body explosive cardio movement",
        type: "Cardio",
        element: "floor",
        intensity: "High",
        imgPath: "/resources/burpees.jpg"
      },
      {
        name: "Chair Step-ups",
        description: "Cardio exercise using a sturdy chair",
        type: "Cardio",
        element: "chair",
        intensity: "Medium",
        imgPath: "/resources/chair-step-ups.jpg"
      },
      {
        name: "Dancing",
        description: "Free-form dancing for cardio fun",
        type: "Cardio",
        element: "floor",
        intensity: "Medium",
        imgPath: "/resources/dancing.jpg"
      },
      {
        name: "Shadow Boxing",
        description: "Boxing movements for cardio workout",
        type: "Cardio",
        element: "floor",
        intensity: "High",
        imgPath: "/resources/shadow-boxing.jpg"
      }
    ];
    
    await Exercise.insertMany(sampleExercises);
    res.json({ message: `Created ${sampleExercises.length} sample exercises!` });
    
  } catch (error) {
    console.error('Error seeding exercises:', error);
    res.status(500).json({ error: 'Failed to seed exercises' });
  }
});

router.post("/main", async (req, res, next) => {
  try {
    const objectName = req.body.pictureObj;
    const typeSelected = req.body.selected;
    
    // First try to find exact match
    let exercises = await Exercise.find({ type: typeSelected, element: objectName });
    
    // If no exact match, try just by type
    if (exercises.length === 0) {
      exercises = await Exercise.find({ type: typeSelected });
      console.log(`No exact match found. Found ${exercises.length} exercises for type: ${typeSelected}`);
    }
    
    // If still no match, get random exercises from any type
    if (exercises.length === 0) {
      exercises = await Exercise.aggregate([
        { $sample: { size: 5 } } // Get 5 random exercises
      ]);
      console.log(`No exercises found for type. Showing ${exercises.length} random exercises`);
    }
    
    // Limit all results to 5 exercises max
    if (exercises.length > 5) {
      exercises = exercises.slice(0, 5);
    }
    
    const user = await User.findById(req.session.currentUser._id).populate("routines");
    
    res.json({ 
      exercises, 
      user,
      matchType: exercises.length === 0 ? 'none' : 
                 req.body.pictureObj ? 'exact' : 
                 typeSelected ? 'type' : 'random'
    });
  } catch (error) {
    console.error('Main route error:', error);
    res.status(500).json({ error: 'Failed to fetch exercises' });
  }
});

router.get("/profile/routine/:id", (req, res, next) => {});

router.get("/connect/:id", (req, res, next) => {
  Picture.findById(req.params.id)
    .populate("user", "name")
    .then((picture) => {
      res.render("single-piece", { picture });
    })
    .catch((error) => {
      console.log(error);
    });
});

module.exports = router;
