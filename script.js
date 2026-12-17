const downloadLink = document.getElementById("downloadLink");

if (downloadLink) {
  downloadLink.addEventListener("click", async (event) => {
    event.preventDefault();

    const fileUrl = downloadLink.getAttribute("href") || "assets/image.png";
    const fileName = downloadLink.getAttribute("download") || "image.png";

    try {
      const response = await fetch(fileUrl);
      if (!response.ok) {
        throw new Error("Gagal mengambil file gambar.");
      }

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      const tempLink = document.createElement("a");
      tempLink.href = blobUrl;
      tempLink.download = fileName;
      document.body.appendChild(tempLink);
      tempLink.click();
      tempLink.remove();

      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      // Fallback: buka file langsung jika fetch/download blob gagal
      window.location.href = fileUrl;
    }
  });
}
