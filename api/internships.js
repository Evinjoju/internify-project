export default async function handler(req, res) {
  try {
    const query = req.url.split('?')[1] || '';
    const response = await fetch(
      `https://prod.internify.cloud/api/internships?${query}`
    );
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}
