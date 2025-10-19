let newRoutine = document.getElementById("newRoutine");
let routineValue;

// Function to display input for existing routines
function displayInput() {
  if (newRoutine) {
    newRoutine.style.display = "block";
  }
}

// Handle routine creation
function handleRoutineCreation() {
  const routineName = document.getElementById("routineName");
  const addBtn = document.querySelector(".add-btn");
  
  if (!routineName || !addBtn) return;
  
  // Update routine value when input changes
  routineName.addEventListener("input", (event) => {
    routineValue = event.target.value.trim();
  });
  
  // Handle form submission
  addBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    
    // Get current value
    routineValue = routineName.value.trim();
    
    if (!routineValue) {
      alert("Please enter a routine name");
      return;
    }
    
    // Disable button and show loading
    addBtn.disabled = true;
    addBtn.textContent = "Creating...";
    
    const data = { routineValue };
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    };
    
    try {
      const response = await fetch(`/personal/addroutine`, options);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const json = await response.json();
      const routineFromDb = json.routine;
      
      console.log("Routine created:", routineFromDb);
      
      // Redirect to the main page or refresh
      window.location.href = '/personal/profile';
      
    } catch (error) {
      console.error("Error creating routine:", error);
      alert("Error creating routine. Please try again.");
      
      // Re-enable button
      addBtn.disabled = false;
      addBtn.textContent = "Create My First Routine";
    }
  });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  handleRoutineCreation();
});
