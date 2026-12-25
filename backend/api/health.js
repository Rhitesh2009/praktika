export default function handler(req, res) {
  res.status(200).json({
    status: 'ok',
    application: 'ParkBack',
    message: 'Backend is working!',
  });
}
