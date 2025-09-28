async function generateQR() {
  const url = document.querySelector("#urlInput").value.trim();
  const img = document.querySelector("#qrImage");
  img.src = ""; // clear previous image

  if (!url) {
    alert("Please enter a URL!");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    if (!response.ok) throw new Error("Failed to generate QR code");

    const blob = await response.blob();
    const imageUrl = URL.createObjectURL(blob);
    img.src = imageUrl;
  } catch (error) {
    console.error("Error:", error);
    alert("Something went wrong. Check your backend.");
  }
}
