export default async function handler(req, res) {
    if (req.method === "POST") {
        return res.status(200).json({ status: "ok" });
    }
    res.status(405).end();
}