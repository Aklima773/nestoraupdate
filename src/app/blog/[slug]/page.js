import Container from '@/components/container/Container';
import { blogData } from '@/lib/demoData/blogData';
import Image from 'next/image';
import image1 from '../../../../public/assets/blog/image1.jpg'
import image2 from '../../../../public/assets/blog/image2.jpg'
import profile from '../../../../public/assets/blog/profile.jpg'
import profile2 from '../../../../public/assets/blog/profile2.jpg'
import profile3 from '../../../../public/assets/blog/profile3.jpg'
import profile4 from '../../../../public/assets/blog/profile4.jpg'
import Semiclone from '../../../../public/assets/icons/blog/Semiclone';
import Facebook from '../../../../public/assets/icons/blog/Facebook';
import Twitter from '../../../../public/assets/icons/blog/Twitter';
import Instagram from '../../../../public/assets/icons/blog/Instagram';
import Linkdin from '../../../../public/assets/icons/blog/Linkdin';
import Arrowleft from '../../../../public/assets/icons/blog/Arrowleft';
import Arrowright from '../../../../public/assets/icons/blog/Arrowright';

import BlogCard from '@/components/section/blog/BlogCard';
import CommentItem from '@/components/form/CommentItem';
import Form from '@/components/form/Form';


export default async function BlogDetails({ params }) {
    const resolvedParams = await params;
    const { slug } = resolvedParams;

    const blog = blogData.find((item) => item.slug === slug || blogData.indexOf(item).toString() === slug);

    if (!blog) {
        return <div>Blog post not found</div>;
    }



    return (
        <section className="">
            <Container className={"px-103 py-25"}>
                <h1 className="text-6xl font-bold leading-[-120%] tracking-[-2%] mb-5">
                    {blog.title}
                </h1>
            
       <div className='user-details mb-12.5'>
          <div className="flex flex-wrap items-center justify-between gap-4 px-2 w-full  py-4">
                    <div className="flex items-center gap-4">
                       
                        <div className="relative w-9.5 h-9.5 rounded-full overflow-hidden bg-gray-200 shrink-0">
                            {blog.authorImg ? (
                                <Image
                                    src={blog.authorImg}
                                    alt={blog.name || "Author"}
                                    fill
                                    className="object-cover"
                                />
                            ) : (
                              
                                <div className="w-full h-full flex items-center justify-center text-gray-500">
                                    {blog.name?.charAt(0) || "A"}
                                </div>
                            )}
                        </div>

                       
                        <div className="flex flex-wrap items-center textgray text-base font-medium">
                            <span className="mr-1.5">{blog.name}</span>
                            <span className="mx-2.5">•</span>
                            <span className='mx-2.5'>{blog.category || "Social Media Marketing"}</span>
                            <span className="mx-2.5">•</span>
                            <span>{blog.date}</span>
                        </div>
                    </div>

                   
                    <div className="textgray text-base font-medium">
                        <span>{blog.readTime || "5 min read"}</span>
                    </div>
                </div>

       </div>
                <div className="relative w-full h-[471px]  mb-25">
                    <Image 
                        src={blog.img} 
                        alt={blog.title} 
                        fill 
                        className="object-cover rounded30"
                    />
                </div>

               
               <div className='details px-29'>
                
              
                    <p className='w-full text-lg leading-[160%] tracking-[0px] font-medium text-base-300'>In the ever-evolving landscape of social media, platforms constantly vie for users' attention. Instagram, known for its innovation in visual content, recently introduced a new feature called Reels, aiming to compete with popular short-form video platforms like TikTok. A new study sheds light on how Instagram Reels stack up against TikTok and Facebook videos, revealing surprising insights into user engagement and content performance.</p>

    <div className='my-12.5'>

                    <h3 className='text-4xl font-extrabold text-gray-200 leading-[140%] tracking-[0%] mb-3.75'>Key Findings:</h3>

                    <p className='w-full text-lg leading-[160%] tracking-[0px] font-medium text-base-300 '>The study, conducted by Next Agency in collaboration with industry experts, analyzed thousands of videos across Instagram Reels, TikTok, and Facebook to understand user behavior and content trends. Here are the key findings:</p>
    </div>

    <div className='point-ans'>
        <h4 className='text22 font-bold text-gray-200 leading-[100%] tracking-[-2%] mb-3.75'>
            1.Higher Engagement on Instagram Reels:
        </h4>

        <p className='w-full text-lg leading-[160%] tracking-[0px] font-medium text-base-300'>Contrary to expectations, the study found that Instagram Reels outperformed both TikTok and Facebook videos in terms of user engagement. Reels garnered higher average likes, comments, and shares, indicating a strong preference among users for this new format.</p>
    </div>
              
               </div>

               <div className='w-full px-40 py-12.5 bg-base-400 border border-base-200 rounded30 my-12.5 flex flex-col iteams-start gap-3.75 relative'>

                <Semiclone className={"absolute top-[18px] left-[113px] "}/>

                <p className='text-2xl font-medium leading-[160%] tracking-[0%] text-gray-200 z-10'>Success in the digital age hinges on adaptation and innovation. Our study sheds light on the transformative power of Instagram Reels, paving of the way for brands to thrive in the dynamic landscape of social media.</p>

                <h1 className='text-primary text22 font-medium leading-[160%] tracking-[0%]'>-{blog.name}</h1>

               </div>

<div className='w-full px-29 flex flex-col iteams-start gap-12.5'>


    <div className='point-ans'>
        <h4 className='text22 font-bold text-gray-200 leading-[100%] tracking-[-2%] mb-3.75'>
            2.Quality Over Quantity:
        </h4>

        <p className='w-full text-lg leading-[160%] tracking-[0px] font-medium text-base-300'>While TikTok boasts a larger user base and a plethora of content, Instagram Reels' success lies in its emphasis on quality over quantity. The study revealed that Reels with polished production value and compelling storytelling consistently performed better than hastily produced TikTok videos.</p>
    </div>

       <div className='point-ans'>
        <h4 className='text22 font-bold text-gray-200 leading-[100%] tracking-[-2%] mb-3.75'>
            3.Audience Demographics:
        </h4>

        <p className='w-full text-lg leading-[160%] tracking-[0px] font-medium text-base-300'>Interestingly, the study also uncovered differences in audience demographics across the platforms. While TikTok remains popular among Gen Z and younger audiences, Instagram Reels attracted a broader demographic range, including Millennials and older age groups. This suggests that Reels may have a wider appeal beyond just the younger demographic.</p>
    </div>

    <div className='image-container w-full flex justify-between gap-7.5'>

        <div className='relative image1 w-full h-[471px] rounded30 overflow-hidden'>
            <Image src={image2} alt='image1' fill className='objevct-cover rounded30'/>

        </div>
        
        <div className='relative image2 w-full h-[471px] rounded30 overflow-hidden'>
            <Image src={image1} alt='image2' fill className='object-cover rounded30'/>

        </div>


    </div>

       <div className=''>

                    <h3 className='text-4xl font-extrabold text-gray-200 leading-[140%] tracking-[0%] mb-3.75'>Implications for Marketers:</h3>

                    <p className='w-full text-lg leading-[160%] tracking-[0px] font-medium text-base-300 '>The study, conducted by Next Agency in collaboration with industry experts, analyzed thousands of videos across Instagram Reels, TikTok, and Facebook to understand user behavior and content trends. Here are the key findings:</p>
<ol className="list-decimal pl-12.5 pt-5 text-lg font-medium text-base-300 leading-[160%] tracking-[0%]">
  <li>Diversify Your Content Strategy</li>
  <li>Focus on Quality and Creativity</li>
  <li>Know Your Audience</li>
  <li>Platform-Specific Content Strategies</li>
  <li>Investment in Influencer Marketing</li>
  <li>Adaptation of Advertising Strategies</li>
  <li>Opportunities for User-Generated Content (UGC)</li>
  <li>Continuous Monitoring and Optimization</li>
  <li>Integration with Overall Marketing Strategy</li>
  <li>Emphasis on Creativity and Authenticity</li>
</ol>
    </div>

     <div className=''>

                    <h3 className='text-4xl font-extrabold text-gray-200 leading-[140%] tracking-[0%] mb-3.75'>Conclusion:</h3>

                    <p className='w-full text-lg leading-[160%] tracking-[0px] font-medium text-base-300 '>The emergence of Instagram Reels as a formidable competitor to TikTok and Facebook videos underscores the dynamic nature of social media. As brands and marketers navigate this rapidly evolving landscape, insights from studies like this provide valuable guidance for optimizing content strategy and driving engagement on social platforms. By embracing the power of short-form video content and leveraging platforms like Instagram Reels, brands can connect with their audience in new and meaningful ways, driving brand awareness, engagement, and ultimately, business growth.</p>
    </div>


<div className="tags w-full flex flex-wrap items-center justify-between ">

 
  <div className="flex items-center flex-wrap gap-3">
    <span className="text-lg font-regular text-accent mr-5">Tags:</span>

    {["Instagram", "TikTok", "Reels", "SocialMediaMarketing"].map((tag, index) => (
      <span
        key={index}
        className="px-2.5 py-1.5 rounded-full border border-base-200 text-sm textgray cursor-pointer mr-2.5"
      >
        {tag}
      </span>
    ))}
  </div>


  <div className="flex items-center gap-4">
    <span className="text-lg font-regular text-accent">Share:</span>

    <div className="flex items-center gap-2.5">

      
      <div className="px-2.5 py-2 flex items-center justify-center rounded-md bg-white text-black cursor-pointer border border-base-200">
       <Facebook/>
      </div>

     
     <div className="px-2.5 py-2 flex items-center justify-center rounded-md bg-white text-black cursor-pointer border border-base-200">
       <Twitter/>
      </div>

      <div className="px-2.5 py-2 flex items-center justify-center rounded-md bg-white text-black cursor-pointer border border-base-200">
       <Instagram/>
      </div>

    <div className="px-2.5 py-2 flex items-center justify-center rounded-md bg-white text-black cursor-pointer border border-base-200">
       <Linkdin/>
      </div>

    </div>
  </div>
</div>
    
    <div className='prev-next-blog flex items-center gap-12.5'>

        <div className='left-side flex items-center gap-5'>
            <div className='px-2.5 py-2.5 rounded-lg bg-base-400 border border-base-200 flex items-center justify-between'>
                <Arrowleft/>
            </div>

            <p className='text-lg text-neutral text-start leading-[160%] tracking-[0%] font-regular'>
             The Rise of Video Content: Trends and Strategies for Success
            </p>

        </div>

       <div className="w-px h-15 bg-base-200"></div>

         <div className='right-side flex items-center gap-5'>
     <div className='px-2.5 py-2.5  rounded-lg bg-base-400 border border-base-200 flex items-center justify-between'>
                <Arrowright/>
            </div>

            <p className='text-lg text-neutral text-end leading-[160%] tracking-[0%] font-regular'>
             The Art of Conversion: Strategies for Improving Website Conversions
            </p>
        </div>

    </div>

  <div className='comment-container bg-base-400 border border-base-200 rounded-3xl p-6 flex items-center gap-4'>

<div className='relative image-container rounded-2xl w-[160px] h-[168px] overflow-hidden'>

    <Image src={profile} alt='profile' fill className='object-cover'/>

</div>

<div className='content-container w-full  flex flex-col items-start gap-4'>

<div className='content'>
    <h4 className='font-bold text22 leading-[100%] tracking-[-2%] text-gray-300 mb-[4px]'>Eleanor Pena</h4>
    <p className='text-lg font-regular leading-[160%] tracking-[0%] text-gray-300'>Founder and Creative Director of Next, an independent digital creative studio based out of NYC founded in 2011. He has over 15 years experience as an award-winning Creative Director/Art for clients.</p>
</div>

<div className='social-icons flex items-center gap-6'>

    <Facebook/>
    <Instagram/>
    <Linkdin/>

</div>



</div>


  </div>

  <div className='border text-base-200 my-15'></div>

</div>


<div className='related-blog-container'>
    <h3 className='text-4xl font-extrabold leading-[140%] tracking-[0%] text-accent'>Related Articles</h3>

       <div className='related-blog grid grid-cols-1 md:grid-cols-2 gap-6 mt-7.25'>
                <BlogCard limit={2}/>

                </div> 

</div>
           

<div className="w-full px-29 comments-section my-15">
    <h3 className="text-4xl font-extrabold text-accent mb-7.5 leading-[140%] tracking-[0%]">Comments (3)</h3>
    
    <div className=" flex flex-col gap-6">
       
        <div className="px-4 pt-4 pb-6 border border-base-200 rounded-2xl bg-base-400">
            <CommentItem 
                name="Devon Lane" 
                date="28 April 2024" 
                image={profile2} 
                text="As the world continues to fight COVID-19 some property owners are searching for way they can improve the Neque porro quisquam est, qui is dolor emr ipsum quia dolor sit amet the consec tetur is adipisci velit, sed Neque porro. security of their buildings."
            />
            
         
            <div className="mt-8 ml-10 md:ml-20 ">
                <CommentItem 
                    name="Devon Lane" 
                    date="28 April 2024" 
                    image={profile3} 
                    text="As the world continues to fight COVID-19 some property owners are searching for way they can improve the Neque porro quisquam est, qui is dolor emr ipsum quia dolor sit amet."
                />
            </div>


        </div>

        {/* Second Parent Comment */}
        <div className="px-4 pt-4 pb-6  border border-base-200 rounded-2xl bg-base-400">
            <CommentItem 
                name="Devon Lane" 
                date="28 April 2024" 
                image={profile4} 
                text="As the world continues to fight COVID-19 some property owners are searching for way they can improve the Neque porro quisquam est, qui is dolor emr ipsum quia dolor sit amet the consec tetur is adipisci velit, sed Neque porro. security of their buildings."
            />
        </div>
    </div>
</div>

<div className='comment-form w-full px-29 mt-15'>

               <h3 className={`text-4xl font-extrabold text-accent mb-7.5 leading-[140%] tracking-[0%] $`}>
        Write a Comment
      </h3>
    <Form></Form>

</div>
              
            </Container>
        </section>
    );
}