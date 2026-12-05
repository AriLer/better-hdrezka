import './styles-override.css'
// The ID of the div you are looking for
const TARGET_DIV_ID = 'my-target-div-id'

// 1. Check if the element is already present on load
function checkForElement() {
  const targetDiv = document.getElementById(TARGET_DIV_ID)

  if (targetDiv) {
    console.log('Found the target div!', targetDiv)

    // Do your behind-the-scenes work here
    // e.g., extract text, modify attributes, or send data to background.js
    performBackgroundAction(targetDiv)

    return true
  }
  return false
}

// Run immediately once the script injects
if (!checkForElement()) {
  // 2. Fallback: If the site loads content dynamically via JS, observe DOM changes
  const observer = new MutationObserver((mutations, obs) => {
    if (document.getElementById(TARGET_DIV_ID)) {
      console.log('Found the target div via MutationObserver!')
      const targetDiv = document.getElementById(TARGET_DIV_ID)

      performBackgroundAction(targetDiv)

      // Stop observing once found so it only activates "once"
      obs.disconnect()
    }
  })

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  })
}

function performBackgroundAction(divElement) {
  // Example action: Read data from the div and message the background script
  const contentToShare = divElement.innerText

  chrome.runtime.sendMessage(
    {
      action: 'DIV_FOUND',
      data: contentToShare,
    },
    (response) => {
      console.log('Background response:', response)
    },
  )
}
