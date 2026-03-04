"use strict";(()=>{var e={};e.id=971,e.ids=[971],e.modules={92509:e=>{e.exports=require("firebase-admin")},72934:e=>{e.exports=require("next/dist/client/components/action-async-storage.external.js")},54580:e=>{e.exports=require("next/dist/client/components/request-async-storage.external.js")},45869:e=>{e.exports=require("next/dist/client/components/static-generation-async-storage.external.js")},20399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},30517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},35900:e=>{e.exports=require("pg")},6113:e=>{e.exports=require("crypto")},57147:e=>{e.exports=require("fs")},22037:e=>{e.exports=require("os")},71017:e=>{e.exports=require("path")},60797:(e,t,r)=>{r.r(t),r.d(t,{originalPathname:()=>p,patchFetch:()=>_,requestAsyncStorage:()=>c,routeModule:()=>u,serverHooks:()=>I,staticGenerationAsyncStorage:()=>R});var a={};r.r(a),r.d(a,{POST:()=>l,dynamic:()=>d});var s=r(49303),i=r(88716),n=r(60670),T=r(87070),E=r(35900),A=r(77999);let o=new E.Pool({connectionString:process.env.DATABASE_URL||"postgresql://starnews:starnews123@localhost:5432/starnews"}),d="force-dynamic";async function l(e){try{let t=await (0,A.ts)(e);if(!(0,A.j5)(t))return T.NextResponse.json({error:"Unauthorized"},{status:403});let r=await o.connect();try{return console.log("Starting Migration..."),await r.query(`
              ALTER TABLE businesses ADD COLUMN IF NOT EXISTS cover_image TEXT;
              ALTER TABLE businesses ADD COLUMN IF NOT EXISTS images JSONB DEFAULT '[]';
              ALTER TABLE enewspapers ADD COLUMN IF NOT EXISTS thumbnail_url TEXT;
              ALTER TABLE enewspapers ADD COLUMN IF NOT EXISTS description TEXT;
              ALTER TABLE news_articles ADD COLUMN IF NOT EXISTS author_name TEXT;
              ALTER TABLE news_articles ADD COLUMN IF NOT EXISTS thumbnail_url TEXT;
              ALTER TABLE news_articles ADD COLUMN IF NOT EXISTS active BOOLEAN DEFAULT true;
        
              CREATE TABLE IF NOT EXISTS users (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                name VARCHAR(255) NOT NULL,
                role VARCHAR(50) DEFAULT 'registered',
                status VARCHAR(50) DEFAULT 'active',
                profile_image TEXT,
                phone VARCHAR(50),
                address TEXT,
                require_password_change BOOLEAN DEFAULT false,
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
              );
              CREATE TABLE IF NOT EXISTS news_categories (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name VARCHAR(255) NOT NULL,
                name_hi VARCHAR(255),
                name_mr VARCHAR(255),
                slug VARCHAR(255) UNIQUE,
                description TEXT,
                active BOOLEAN DEFAULT true,
                created_at TIMESTAMP DEFAULT NOW()
              );
              CREATE TABLE IF NOT EXISTS news_articles (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                title TEXT NOT NULL,
                content TEXT,
                category_id UUID,
                city VARCHAR(255),
                genre VARCHAR(100) DEFAULT 'breaking',
                main_image TEXT,
                gallery_images JSONB DEFAULT '[]',
                video_url TEXT,
                youtube_url TEXT,
                is_livestream BOOLEAN DEFAULT false,
                livestream_url TEXT,
                tags JSONB DEFAULT '[]',
                meta_description TEXT,
                author_id UUID,
                approval_status VARCHAR(50) DEFAULT 'draft',
                featured BOOLEAN DEFAULT false,
                views INTEGER DEFAULT 0,
                rejection_reason TEXT,
                published_at TIMESTAMP,
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
              );
              CREATE TABLE IF NOT EXISTS businesses (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name VARCHAR(255) NOT NULL,
                description TEXT,
                category VARCHAR(255),
                address TEXT,
                city VARCHAR(255),
                phone VARCHAR(50),
                email VARCHAR(255),
                website TEXT,
                image TEXT,
                owner_id UUID,
                approval_status VARCHAR(50) DEFAULT 'pending',
                active BOOLEAN DEFAULT true,
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
              );
              CREATE TABLE IF NOT EXISTS classified_ads (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                title VARCHAR(255) NOT NULL,
                description TEXT,
                category VARCHAR(255),
                price DECIMAL(10,2),
                contact_name VARCHAR(255),
                contact_phone VARCHAR(50),
                contact_email VARCHAR(255),
                location VARCHAR(255),
                images JSONB DEFAULT '[]',
                approval_status VARCHAR(50) DEFAULT 'pending',
                active BOOLEAN DEFAULT true,
                user_id UUID,
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
              );
              CREATE TABLE IF NOT EXISTS settings (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                key VARCHAR(255) UNIQUE NOT NULL,
                value JSONB,
                updated_at TIMESTAMP DEFAULT NOW()
              );
              CREATE TABLE IF NOT EXISTS site_settings (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                type VARCHAR(255) UNIQUE NOT NULL,
                items JSONB,
                enabled BOOLEAN DEFAULT true,
                article_ids JSONB DEFAULT '[]',
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
              );
              CREATE TABLE IF NOT EXISTS enewspapers (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                title VARCHAR(255) NOT NULL,
                pdf_url TEXT NOT NULL,
                publish_date DATE,
                active BOOLEAN DEFAULT true,
                created_at TIMESTAMP DEFAULT NOW()
              );
              CREATE TABLE IF NOT EXISTS reporter_applications (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                full_name VARCHAR(255) NOT NULL,
                phone VARCHAR(50),
                email VARCHAR(255),
                experience TEXT,
                portfolio TEXT,
                reason TEXT,
                status VARCHAR(50) DEFAULT 'PENDING',
                admin_note TEXT,
                submitted_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
              );
              CREATE TABLE IF NOT EXISTS business_promotions (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                business_name VARCHAR(255) NOT NULL,
                owner_name VARCHAR(255),
                phone VARCHAR(50),
                email VARCHAR(255),
                address TEXT,
                description TEXT,
                status VARCHAR(50) DEFAULT 'PENDING',
                admin_note TEXT,
                submitted_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
              );
              CREATE TABLE IF NOT EXISTS breaking_ticker (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                text TEXT,
                texts JSONB DEFAULT '[]',
                status VARCHAR(50) DEFAULT 'active',
                updated_at TIMESTAMP DEFAULT NOW(),
                updated_by VARCHAR(255)
              );
            `),console.log("Schema verified."),console.log("Adding Indexes..."),await r.query(`
                CREATE INDEX IF NOT EXISTS idx_news_approval ON news_articles(approval_status, active);
                CREATE INDEX IF NOT EXISTS idx_news_category ON news_articles(category_id);
                CREATE INDEX IF NOT EXISTS idx_news_published ON news_articles(published_at DESC);
                CREATE INDEX IF NOT EXISTS idx_news_author ON news_articles(author_id);
                CREATE INDEX IF NOT EXISTS idx_businesses_status ON businesses(approval_status, active);
                CREATE INDEX IF NOT EXISTS idx_classifieds_status ON classified_ads(approval_status, active);
            `),console.log("Indexes applied."),T.NextResponse.json({success:!0,message:"Migration and Indexing Complete"})}finally{r.release()}}catch(e){return console.error("Migration Failed:",e),T.NextResponse.json({error:e.message},{status:500})}}let u=new s.AppRouteRouteModule({definition:{kind:i.x.APP_ROUTE,page:"/api/admin/migrate/route",pathname:"/api/admin/migrate",filename:"route",bundlePath:"app/api/admin/migrate/route"},resolvedPagePath:"C:\\Users\\Aman Talukdar\\Downloads\\PMQ1-main\\frontend\\app\\api\\admin\\migrate\\route.js",nextConfigOutput:"standalone",userland:a}),{requestAsyncStorage:c,staticGenerationAsyncStorage:R,serverHooks:I}=u,p="/api/admin/migrate/route";function _(){return(0,n.patchFetch)({serverHooks:I,staticGenerationAsyncStorage:R})}},77999:(e,t,r)=>{r.d(t,{K$:()=>i,j5:()=>E,nu:()=>T,ts:()=>n});var a=r(64002),s=r(71615);let i={PUBLIC:"public",REGISTERED:"registered",ADVERTISER:"advertiser",REPORTER:"reporter",SUPER_ADMIN:"super_admin"};async function n(e){let t=(0,a.v0)(),r=(0,a.getDb)();if(!t||!r)return console.error("Firebase services not available in getCurrentUser"),null;try{let a=e.headers.get("authorization"),n=a?.replace("Bearer ","");if(!n)try{let e=(0,s.cookies)();n=e.get("token")?.value}catch(e){}if(!n)return null;let T=await t.verifyIdToken(n),E=T.uid,A=await r.collection("users").doc(E).get();if(!A.exists)return{userId:E,email:T.email,role:i.REGISTERED};let o=A.data();return{userId:E,email:T.email,role:o.role||i.REGISTERED,...o}}catch(e){return console.error("Auth Error:",e.code,e.message),null}}function T(e,t){return!!e&&t.includes(e.role)}function E(e){return e?.role===i.SUPER_ADMIN}},64002:(e,t,r)=>{r.d(t,{getDb:()=>l,v0:()=>u});var a=r(92509),s=r(71017),i=r.n(s),n=r(57147),T=r.n(n),E=r(16636),A=r.n(E);let o=e=>{if(!e)return null;let t=e.replace(/^['"](.*)['"]$/,"$1"),r="-----BEGIN PRIVATE KEY-----",a="-----END PRIVATE KEY-----";if(t.includes(r)&&t.includes(a)){let e=t.substring(t.indexOf(r)+r.length,t.indexOf(a)),s=(e=(e=e.replace(/\\n/g,"")).replace(/\s+/g,"")).match(/.{1,64}/g)||[];t=`${r}
${s.join("\n")}
${a}
`}else t=t.replace(/\\n/g,"\n");return t},d=()=>{if(a.apps.length>0)return a.apps[0];for(let e of[i().resolve(process.cwd(),".env.local"),i().resolve(process.cwd(),"frontend",".env.local"),i().join(__dirname,"..",".env.local"),i().join(__dirname,"..","..",".env.local")])if(T().existsSync(e)){A().config({path:e});break}let e=process.env.FIREBASE_PROJECT_ID||"starnews-dd052",t=process.env.FIREBASE_CLIENT_EMAIL,r=process.env.FIREBASE_PRIVATE_KEY;if(!e||!t||!r)return console.error(`[FirebaseAdmin] Missing credentials. PID:${!!e} EMAIL:${!!t} KEY:${!!r}`),null;try{let s=o(r);return console.log("[FirebaseAdmin] Attempting Init..."),console.log(`- Project ID: ${e}`),console.log(`- Private Key Length: ${s.length}`),console.log(`- Key starts with header: ${s.trim().startsWith("-----BEGIN PRIVATE KEY-----")}`),a.initializeApp({credential:a.credential.cert({projectId:e,clientEmail:t,privateKey:s}),storageBucket:process.env.FIREBASE_STORAGE_BUCKET||"starnews-dd052.firebasestorage.app"})}catch(e){return console.error("[FirebaseAdmin] Initialization Failed:",e.message),e.message.includes("DECODER")&&console.error("[FirebaseAdmin] HINT: Your FIREBASE_PRIVATE_KEY format is likely invalid. Ensure it includes \\n and is wrapped in quotes in .env.local"),null}},l=()=>d()?a.firestore():null,u=()=>d()?a.auth():null;l(),u()}};var t=require("../../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),a=t.X(0,[8948,5972,7177],()=>r(60797));module.exports=a})();