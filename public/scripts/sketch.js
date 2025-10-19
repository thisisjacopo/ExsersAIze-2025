p5.disableFriendlyErrors = true;

let classifier;
let inputImage = document.getElementById("img");
let urlImg;
let pictureObj;

function preload() {
  classifier = ml5.imageClassifier(
    "https://teachablemachine.withgoogle.com/models/aQ7BIt5bH/model.json"
  );
}

function setup() {
  // leave setup here, do not delete!
  noCanvas();
}
inputImage.addEventListener("change", (e) => {
  urlImg = URL.createObjectURL(event.target.files[0]);
  imageReady(urlImg);
});

function imageReady(img1) {
  img1 = createImg(urlImg, "alt", () => {
    classifier.classify(img1, gotResult);
  });
  img1.hide();
}

const selectElement = document.getElementById("excercise-select");
let filterResult;

// Function to get emoji for each object type
function getObjectEmoji(objectName) {
  const emojiMap = {
    'cat': '🐱',
    'bottle': '🍾',
    'sofa': '🛋️',
    'table': '🪑',
    'plant': '🌱',
    'plant2': '🌿',
    'body': '🧘‍♂️',
    'floor': '🏠',
    'wall': '🧱',
    'chair': '🪑'
  };
  return emojiMap[objectName] || '🎯';
}

selectElement.addEventListener("change", (event) => {
  filterResult = event.target.value;
  handleSubmit(filterResult);
});

function gotResult(err, results) {
  if (err) {
    console.error(err);
  }

  pictureObj = results[0].label;
}

const handleSubmit = async (filteredResult) => {
  let selected = filteredResult;
  let data = {
    selected,
    pictureObj,
  };
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };

  // Get containers
  const resultsContainer = document.querySelector(".exercise-results");
  const exContainer = document.querySelector(".each-ex");
  
  // Show loading state
  resultsContainer.innerHTML = '<p style="color: #666; width: 100%; text-align: center; margin: 30px 0;">Loading exercises...</p>';

  const response = await fetch("/main", options);
  const json = await response.json();
  let exerciseFromDB = json.exercises;
  let matchType = json.matchType;
  
  console.log('Exercises found:', exerciseFromDB.length, 'Match type:', matchType);
  
  // Create header message
  let headerMessage = '';
  if (matchType === 'exact') {
    headerMessage = '<h3 style="color: #4CAF50; text-align: center; margin-bottom: 25px;">✓ Perfect match! Here are exercises for your photo and type:</h3>';
  } else if (matchType === 'type') {
    headerMessage = '<h3 style="color: #FF9800; text-align: center; margin-bottom: 25px;">⚡ Great! Here are ' + selected + ' exercises (we\'ll work with what you have!):</h3>';
  } else if (matchType === 'random') {
    headerMessage = '<h3 style="color: #2196F3; text-align: center; margin-bottom: 25px;">🎯 Let\'s try something new! Here are some recommended exercises:</h3>';
  }
  
  if (exerciseFromDB.length === 0) {
    resultsContainer.innerHTML = headerMessage + '<p style="color: #ff6b6b; width: 100%; text-align: center; margin: 30px 0; font-size: 1.1em;">Oops! No exercises in database yet. Add some exercises first!</p>';
    return;
  }
  
  // Set up the layout: header + flex container
  resultsContainer.innerHTML = headerMessage + '<div class="exercises-grid" style="display: flex; flex-wrap: wrap; gap: 15px; justify-content: center;"></div>';
  
  const exercisesGrid = document.querySelector('.exercises-grid');
  
  // Create exercise cards
  exerciseFromDB.forEach((e) => {
    let optionString = json.user.routines.reduce((accumulator, routine) => {
      return (accumulator += ` <option value='/personal/add/${e._id}/${routine._id}'>${routine.name}</option>`);
    }, `<option value=''>Add to routine</option>`);

    let eachEx = createDiv(`
      <div class="exercise-card" style="
        border-radius: 10px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        padding: 0;
        width: 280px;
        height: auto;
        min-height: 140px;
        max-height: 140px;
        transition: all 0.3s ease;
        border: 2px solid #ff6b6b;
        overflow: hidden;
        display: flex;
        flex-direction: column;
      ">
        <!-- Red accent bar -->
        <div style="background: linear-gradient(90deg, #ff6b6b, #ff5252); height: 3px; width: 100%; flex-shrink: 0;"></div>
        
        <!-- Card content -->
        <div style="padding: 10px; flex: 1; display: flex; flex-direction: column; min-height: 0;">
          <!-- Header with actions -->
          <div class="card-header" style="display: flex; gap: 6px; margin-bottom: 8px; flex-shrink: 0;">
            <select class="ex-move-btn" style="
              flex: 1; 
              padding: 4px 6px; 
              font-size: 0.75em; 
              border-radius: 4px; 
              border: 1px solid #ddd; 
              background: white;
              height: 24px;
              cursor: pointer;
            ">
              ${optionString}
            </select>
            <button class="ex-delete-btn" style="
              background: #ff6b6b; 
              color: white; 
              border: none; 
              border-radius: 4px; 
              padding: 4px 8px; 
              cursor: pointer; 
              height: 24px; 
              font-size: 0.8em;
              font-weight: 500;
            ">×</button>
          </div>
          
          <!-- Main content -->
          <div class="ex-main" style="display: flex; gap: 10px; flex: 1; align-items: center;">
            <div class="ex-image" style="
              width: 45px; 
              height: 45px; 
              border-radius: 8px; 
              background: #f8f9fa;
              display: flex;
              align-items: center;
              justify-content: center;
              flex-shrink: 0;
              border: 1px solid #eee;
              font-size: 20px;
            ">
              ${getObjectEmoji(e.element)}
            </div>
            
            <div class="ex-details" style="flex: 1; min-width: 0;">
              <h4 style="
                color: #2c3e50; 
                margin: 0 0 4px 0; 
                font-size: 0.9em; 
                font-weight: 600;
                line-height: 1.2;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
              ">${e.name}</h4>
              
              <div class="ex-tags" style="
                display: flex; 
                gap: 4px; 
                margin-bottom: 4px;
              ">
                <span style="
                  background: #ff6b6b; 
                  color: white; 
                  padding: 1px 6px; 
                  border-radius: 10px; 
                  font-size: 0.65em; 
                  font-weight: 500;
                ">${e.type}</span>
                <span style="
                  background: #4CAF50; 
                  color: white; 
                  padding: 1px 6px; 
                  border-radius: 10px; 
                  font-size: 0.65em; 
                  font-weight: 500;
                ">${e.intensity}</span>
              </div>
              
              <p style="
                color: #555; 
                font-size: 0.75em; 
                line-height: 1.2; 
                margin: 0 0 2px 0;
                overflow: hidden;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
              ">${e.description}</p>
              
              <div style="
                color: #888; 
                font-size: 0.65em; 
                margin: 0;
                font-style: italic;
              ">with ${e.element}</div>
            </div>
          </div>
        </div>
      </div>
    `);

    exercisesGrid.appendChild(eachEx.elt);

    // Add hover effects and interactions
    const cardElement = eachEx.elt.querySelector('.exercise-card');
    const deleteBtn = eachEx.elt.querySelector('.ex-delete-btn');
    
    // Card hover effect
    cardElement.addEventListener('mouseenter', () => {
      cardElement.style.transform = 'translateY(-4px)';
      cardElement.style.boxShadow = '0 8px 25px rgba(255,107,107,0.2), 0 4px 10px rgba(0,0,0,0.1)';
    });
    cardElement.addEventListener('mouseleave', () => {
      cardElement.style.transform = 'translateY(0)';
      cardElement.style.boxShadow = '0 3px 10px rgba(0,0,0,0.12)';
    });
    
    // Button hover effects
    deleteBtn.addEventListener('mouseenter', () => {
      deleteBtn.style.background = '#ff5252';
      deleteBtn.style.transform = 'scale(1.05)';
    });
    deleteBtn.addEventListener('mouseleave', () => {
      deleteBtn.style.background = '#ff6b6b';
      deleteBtn.style.transform = 'scale(1)';
    });
    
    // Event listeners
    const selectedElement = eachEx.elt.querySelector(".ex-move-btn");
    const removeElement = eachEx.elt.querySelector(".ex-delete-btn");
    
    removeElement.addEventListener("click", (e) => {
      eachEx.elt.remove();
    });
    
    selectedElement.addEventListener("change", (e) => {
      if (e.target.value) {
        eachEx.elt.style.opacity = '0.5';
        fetch(e.target.value)
          .then((response) => {
            if (response.ok) {
              eachEx.elt.remove();
              console.log("Exercise added to routine successfully!");
            } else {
              eachEx.elt.style.opacity = '1';
              alert('Failed to add exercise to routine');
            }
          })
          .catch((error) => {
            eachEx.elt.style.opacity = '1';
            console.error('Error:', error);
          });
        e.target.value = "";
      }
    });
  });
};
