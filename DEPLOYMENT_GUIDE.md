# Deployment Guide - School/College ERP System

## Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB)
- Razorpay account
- OpenAI API key
- Cloudinary account
- Gmail account (for email notifications)

## Environment Variables Setup

### Backend (.env)
Create `/backend-nodejs/.env`:
```env
PORT=9000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/erp_db
JWT_SECRET=your_random_secret_key_min_32_characters
MAIL_HOST=smtp.gmail.com
MAIL_USER=your-email@gmail.com
MAIL_PASS=your_gmail_app_password
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=xxxxxxxxxxxxxxxxxxxxxxxxx
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxx
FRONTEND_URL=https://your-frontend-url.com
```

### Frontend (.env)
Update `/frontend/.env`:
```env
REACT_APP_BACKEND_URL=https://your-backend-url.com
```

## Deployment Options

### Option 1: AWS Deployment

#### Backend (EC2)
1. Launch EC2 instance (Ubuntu 22.04)
2. Install Node.js:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```
3. Install PM2:
   ```bash
   sudo npm install -g pm2
   ```
4. Clone and setup:
   ```bash
   git clone <your-repo>
   cd backend-nodejs
   npm install
   # Add .env file
   pm2 start server.js --name erp-backend
   pm2 startup
   pm2 save
   ```
5. Configure Nginx as reverse proxy
6. Setup SSL with Let's Encrypt

#### Frontend (S3 + CloudFront)
1. Build frontend:
   ```bash
   cd frontend
   npm run build
   ```
2. Upload build folder to S3 bucket
3. Enable static website hosting
4. Create CloudFront distribution
5. Configure custom domain with Route 53

### Option 2: Render Deployment

#### Backend
1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Set build command: `cd backend-nodejs && npm install`
5. Set start command: `cd backend-nodejs && npm start`
6. Add environment variables in Render dashboard
7. Deploy

#### Frontend
1. Create new Static Site on Render
2. Connect GitHub repository
3. Set build command: `cd frontend && npm run build`
4. Set publish directory: `frontend/build`
5. Add environment variables
6. Deploy

### Option 3: Vercel Deployment

#### Backend (Serverless)
1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```
2. Create `vercel.json` in backend-nodejs:
   ```json
   {
     "version": 2,
     "builds": [{ "src": "server.js", "use": "@vercel/node" }],
     "routes": [{ "src": "/(.*)", "dest": "/server.js" }]
   }
   ```
3. Deploy:
   ```bash
   cd backend-nodejs
   vercel --prod
   ```
4. Add environment variables in Vercel dashboard

#### Frontend
1. Deploy frontend:
   ```bash
   cd frontend
   vercel --prod
   ```
2. Add environment variables

### Option 4: DigitalOcean App Platform

1. Push code to GitHub
2. Create new App in DigitalOcean
3. Add backend component:
   - Type: Web Service
   - Source: GitHub repo
   - Build: `cd backend-nodejs && npm install`
   - Run: `cd backend-nodejs && npm start`
4. Add frontend component:
   - Type: Static Site
   - Build: `cd frontend && npm run build`
   - Output: `frontend/build`
5. Add environment variables
6. Deploy

## Post-Deployment Checklist

### Backend
- [ ] MongoDB connection working
- [ ] All API endpoints accessible
- [ ] CORS configured for frontend URL
- [ ] SSL certificate installed
- [ ] Email sending working
- [ ] Razorpay test payments working
- [ ] OpenAI API calls working

### Frontend
- [ ] Backend API URL configured
- [ ] All pages loading correctly
- [ ] Login/Register working
- [ ] Role-based routing working
- [ ] Payment gateway integration working

## Security Best Practices

1. **Environment Variables**
   - Never commit .env files
   - Use strong JWT secret (min 32 characters)
   - Rotate secrets regularly

2. **Database**
   - Enable MongoDB authentication
   - Use IP whitelist in MongoDB Atlas
   - Regular backups

3. **API Security**
   - Implement rate limiting
   - Add request validation
   - Enable HTTPS only
   - Set secure CORS policy

4. **Payments**
   - Use Razorpay test keys in development
   - Switch to live keys only in production
   - Verify all payment signatures

## Monitoring & Maintenance

### Logging
- Use PM2 logs: `pm2 logs erp-backend`
- Implement application logging (Winston/Morgan)
- Set up error tracking (Sentry)

### Database Backups
- Enable automated backups in MongoDB Atlas
- Test restore procedure
- Keep 30-day backup retention

### Performance
- Monitor API response times
- Optimize database queries
- Use CDN for frontend assets
- Enable gzip compression

## Troubleshooting

### Backend Not Starting
```bash
# Check logs
pm2 logs erp-backend

# Check MongoDB connection
mongo "mongodb+srv://cluster.mongodb.net" --username <user>

# Test API endpoint
curl https://your-backend-url.com/api
```

### Frontend Build Issues
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install

# Check environment variables
cat .env

# Build
npm run build
```

### Payment Integration Issues
- Verify Razorpay keys are correct
- Check webhook configuration
- Test in sandbox mode first
- Verify signature generation

## Scaling Considerations

### Horizontal Scaling
- Use load balancer (AWS ALB, Nginx)
- Deploy multiple backend instances
- Use session store (Redis)

### Database Scaling
- Use MongoDB replica sets
- Enable sharding for large datasets
- Add read replicas

### Caching
- Implement Redis caching
- Use CDN for static assets
- Cache frequent database queries

## Cost Estimation

### AWS
- EC2 t3.small: ~$15/month
- S3 + CloudFront: ~$5/month
- MongoDB Atlas M10: ~$57/month
- **Total: ~$77/month**

### Render
- Web Service: $7/month
- Static Site: Free
- MongoDB Atlas: $57/month
- **Total: ~$64/month**

### Vercel
- Pro Plan: $20/month
- MongoDB Atlas: $57/month
- **Total: ~$77/month**

## Support

For deployment issues:
1. Check logs first
2. Verify environment variables
3. Test API endpoints individually
4. Check database connection
5. Review CORS configuration

---

**Remember**: Always test in staging environment before production deployment!
