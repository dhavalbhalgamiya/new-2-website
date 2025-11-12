
import axios from 'axios';

export default async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  try {
    const url = `https://${process.env.MAILCHIMP_API_SERVER}.api.mailchimp.com/3.0/lists/${process.env.MAILCHIMP_AUDIENCE_ID}/members`
    
    const data = {
      email_address: email,
      status: "pending",
    }
    const base64ApiKey = Buffer.from(`anystring:${process.env.MAILCHIMP_API_KEY}`).toString("base64")

    const headers = {
      "Content-Type": "application/json",
      Authorization: `Basic ${base64ApiKey}`,
   }
    
    const response = await axios.post(url, data, { headers })

    return res.status(200).json({ error: '' });
  } catch (error) {
    if(error.response.data.title === "Member Exists"){
      return res.status(500).json({ error: 'You have already subscribed!' });
    }else{

      return res.status(500).json({ error: error.response.data.title || 'Something went wrong' });
    }
  }
};