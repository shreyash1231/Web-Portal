"use client";
import Image from "next/image";
import { useState } from "react";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

const faqs = [
  {
    question: "What is Cohorts?",
    answer:
      "Cohorts is a platform that allows creators, coaches, and brands to build, engage, and monetize their communities through customizable features and tools.",
  },
  {
    question: "How do I create a community on Cohorts?",
    answer:
      "Simply sign up and follow our 4-minute launch flow to get started!",
  },
  {
    question:
      "What payment options do you offer for the Plus and Premium plans?",
    answer:
      "We support all major credit and debit cards, with monthly or yearly billing cycles.",
  },
  {
    question: "Can I switch plans later?",
    answer:
      "Yes, you can upgrade or downgrade anytime from your account settings.",
  },
  {
    question: "Is my content secure on Cohorts?",
    answer:
      "Yes, we use industry-standard encryption and best practices to keep your data safe.",
  },
  {
    question: "What kind of support do you provide?",
    answer:
      "We offer 24/7 chat and email support for all plans, plus onboarding help for Premium.",
  },
];

export default function Home() {
  const tabs = ["Build", "Engage", "Monetize"];
  const [activeTab, setActiveTab] = useState("Build");
  const [openIndex, setOpenIndex] = useState(0);
  const [communityName, setCommunityName] = useState("Hiking Champs");
  const creatorUserTabs = ["Creators", "Users"];
  const [activeCU, setActiveCU] = useState("Creators");
  const toggle = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const files = [
    {
      name: "How to start_Lesson.Mp4",
      color: "bg-pink-600",
    },
    {
      name: "Lecture 2_download.Pdf",
      color: "bg-violet-500",
    },
    {
      name: "Hiking Preparation.Mp4",
      color: "bg-purple-700",
    },
  ];
  return (
    <main className="bg-[url('/background.png')] bg-no-repeat bg-cover text-white min-h-screen py-12 px-6">
      <div>
        {/* Header */}
        <header className="flex items-center justify-between px-10 py-4 w-full box-border">
          <div className="flex items-center">
            <Image
              src="/COHORTS LOGO ICON (WHITE) 1.png"
              alt="Cohorts Logo"
              width={40}
              height={40}
            />
          </div>

          <nav className="flex gap-[50px] text-[20px]">
            <span className="cursor-pointer hover:text-[rgb(176,80,176)] transition-colors duration-300">
              Home
            </span>
            <span className="cursor-pointer hover:text-[rgb(176,80,176)] transition-colors duration-300">
              About Us
            </span>
            <span className="cursor-pointer hover:text-[rgb(176,80,176)] transition-colors duration-300">
              Contact Us
            </span>
          </nav>

          <div className="border border-white rounded-md bg-[#271A34] px-4 py-2 cursor-pointer transition-colors duration-300 hover:bg-[#3A254F]">
            <span>Sign Up</span>
          </div>
        </header>

        <main>
          {/* Design Section */}

          {/* Text Section */}
          <div className="text-center mx-[20px] mt-[60px] mb-[80px] text-[42px] break-words">
            <span>
              The complete community platform for{" "}
              <span className="text-[#7816C9]">Business!</span>
            </span>
            <span className="block text-[24px] mt-[25px]">
              {" "}
              Build, Engage, and Monetize Your Community - All in One Platform
            </span>
          </div>

          {/* Member Section */}
          <div className="relative flex justify-center mt-[10px] ml-[7px]">
            <Image
              className="block"
              src="/Dashboard.png"
              alt="Dashboard Image"
              width={770}
              height={514}
            />
          </div>

          {/* Button Section */}
          <div className="text-center mb-16 relative mt-10 flex justify-center items-center">
            <input
              type="button"
              className="inline-block px-4 py-3 h-10 bg-purple-700 rounded-xl text-xs font-semibold text-white cursor-pointer transition-colors duration-300 ease-in-out hover:bg-purple-800"
              value="Get Started for Free"
            />
          </div>


          <div className="flex justify-center mt-[200px]">
            <div className="inline-block px-4 py-1 bg-white text-purple-700 rounded-full text-xs  mb-2">
              CHANGE MAKERS
            </div>
          </div>
         
          {/* Creators Title */}
        <div className="relative text-center text-[36px] text-[#F1E3FC] mt-[15px] font-[Inter]">
          <div className="bg-[#861DEF] border border-[#9104FC] z-0 w-[250px] h-[16px] rounded-[8px] absolute top-[40px] left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-3deg]"></div>
          <span className="relative z-10">Creators and Communities on Cohorts</span>
        </div>
          {/* Container Strip */}
          <div className="bg-[#0E0E10] w-full h-[55px] mt-[65px] flex items-center gap-[50px] pl-[16px] border border-[#1C1C21]">
            {[
              "Lifestyle",
              "Technology",
              "Travel",
              "Fashion",
              "Music",
              "Education",
              "Sports",
              "FITNESS",
              "Adventure",
            ].map((category, index) => (
              <span key={index} className="flex items-center gap-[6px]">
                <Image
                  src="/COHORTS LOGO ICON (WHITE) 1.png"
                  alt="Cohorts Logo"
                  width={30}
                  height={23}
                />
                <span className="font-[Manrope] font-normal text-[14px] leading-[150%] uppercase text-[#D6D0FD] relative top-[1px]">
                  {category}
                </span>
              </span>
            ))}
          </div>

          {/* Frame Section */}
          <div className="mt-0 w-full flex justify-center">
            <Image
              src="/Frame 1321314518.png"
              alt="Frame Image"
              width={1727}
              height={424}
              className="w-full h-auto block"
            />
          </div>
          {/* Built for this */}
          <div className="flex justify-center mt-10">
            <div className="inline-block px-4 py-1 bg-white text-purple-700 rounded-full text-xs  mb-2">
              BUILT FOR THIS
            </div>
          </div>

          {/* Empowering */}
          <div className="text-[36px] w-full text-center font-[Inter] text-white flex flex-col items-center justify-center mt-[20px] relative">
            <span>Empowering Every Kind of</span>
            <span className="mt-[5px] relative">
              <div className="bg-[#861DEF] border border-[#9104FC] z-0 w-[295px] h-[16px] rounded-[8px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-4deg] top-[40px]"></div>
              <span className="relative z-10">Community!</span>
            </span>
          </div>
          {/* Community OS + Monetisation */}
          <div className="flex justify-center items-start gap-[30px] mt-[30px] flex-wrap">
            {/* Community OS */}
            
            <div className="w-[835px] h-[348px] bg-gradient-to-b from-[rgba(44,7,75,0.87)] to-black rounded-[22px] flex flex-col flex-shrink-0">
              <span className="text-[40px] text-white leading-[1.2] font-[Inter] ml-[90px] mt-[60px]">
                   <Image
                  src="/downward.png"
                  alt="Frame Image"
                  width={23}
                  height={24}
                  className="ml-[-20px]"
                />
                Community OS - Built for Depth,
              </span>
              <span className="text-[40px] text-white leading-[1.2] font-[Inter] ml-[90px] mt-[5px]">
                Not Just Broadcast
              </span>
              <span className="mt-[45px] ml-[90px] text-white text-[16px] leading-[1.4] font-[Inter]">
                Real communities are more than comments.
                <br />
                Host live events, run deep discussions, and create spaces where
                your people <br />
                engage - not just scroll.
              </span>
            </div>

            {/* Monetisation */}
            <div className="relative w-[501px] h-[348px] rounded-[22px] bg-white flex-shrink-0">
              <Image
                className="absolute top-[58px] left-[40px]"
                src="/Aperture.png"
                alt="Aperture"
                width={61}
                height={61}
              />
              <span className="absolute top-[170px] left-[40px] text-[24px] font-[Inter] text-black">
                Monetisation
              </span>
              <span className="absolute top-[210px] left-[40px] text-[18px] font-[Inter] text-black">
                Coins, events, memberships - without the <br />
                algorithm middleman. We let you earn from <br />
                what actually matters: connection, not clout.
              </span>
            </div>
          </div>

          {/* Course Hosting + Brand Internet + Creator Economy */}
          <div className="flex justify-center items-start gap-[30px] mt-[30px] flex-wrap">
            {/* Course Hosting */}
            <div className="w-[435px] h-[348px] bg-gradient-to-b from-[rgba(44,7,75,0.87)] to-black rounded-[22px] flex flex-col relative text-white flex-shrink-0">
              <Image
                className="ml-[35px] mt-[35px] mb-[30px]"
                src="/Course Assign.png"
                alt="Course"
                width={70}
                height={70}
              />
              <span className="text-[24px] font-[Inter] mb-[25px] ml-[35px]">
                Course Hosting with <br />
                Community Built-In
              </span>
              <span className="text-[18px] font-[Sora] leading-[1.5] text-white ml-[35px]">
                Launch courses where learning is <br />
                social, real-time, and feedback-
                <br />
                driven.
              </span>
            </div>

            {/* Brand Internet */}
            <div className="w-[435px] h-[348px] rounded-[22px] flex flex-col relative bg-white flex-shrink-0">
              <Image
                className="ml-[35px] mt-[35px] mb-[30px]"
                src="/bulb.png"
                alt="Bulb"
                width={80}
                height={80}
              />
              <span className="text-[24px] mb-[25px] ml-[35px] font-[Inter] text-black">
                Brands and Internet Startups
              </span>
              <span className="text-[18px] font-[Sora] leading-[1.5] text-black ml-[35px]">
                Create customer-led communities
                <br />
                that fuel feedback loops, loyalty, and <br />
                true product evangelism.
              </span>
            </div>

            {/* Creator Economy */}
            <div className="w-[435px] h-[348px] bg-gradient-to-b from-[rgba(44,7,75,0.87)] to-black rounded-[22px] flex flex-col relative text-white flex-shrink-0">
              <Image
                className="ml-[35px] mt-[35px] mb-[30px]"
                src="/Youtuber.png"
                alt="Youtuber"
                width={70}
                height={70}
              />
              <span className="text-[24px] font-[Inter] mb-[25px] ml-[35px]">
                Designed for the Creator
                <br /> Economy 2.0
              </span>
              <span className="text-[18px] font-[Sora] leading-[1.5] text-white ml-[35px]">
                Beyond content - it’s connection that
                <br />
                pays. We let you own your income,
                <br />
                and future - all in one place.
              </span>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mb-16 relative mt-10 flex justify-center items-center">
            <input
              type="button"
              className="inline-block px-4 py-3 h-10 bg-purple-700 rounded-xl text-xs font-semibold text-white cursor-pointer transition-all duration-300 ease-in-out hover:bg-purple-800 hover:scale-105"
              value="“Get Started for Free”"
            />
          </div>
          <div className="flex justify-center">
            <div className="inline-block px-4 py-1 bg-white text-purple-700 rounded-full text-xs  mb-2">
              FEATURES
            </div>
          </div>

          <div className="text-[36px] w-full text-center font-[Inter] text-white flex flex-col items-center justify-center mt-[20px] relative">
            <span>What can you do on</span>
            <span className="mt-[5px] relative">
              <div className="bg-[#861DEF] border border-[#9104FC] z-0 w-[295px] h-[16px] rounded-[8px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-4deg] top-[40px]"></div>
              <span className="relative z-10">Cohorts?</span>
            </span>
          </div>
            <div className="relative flex bg-purple-700 rounded-full p-1 mt-15 mx-auto w-[250px]">
            {/* Sliding Indicator */}
            <div
              className="absolute top-1 bottom-1 left-1 transition-all duration-300 ease-in-out bg-white rounded-full w-[110px]"
              style={{
                transform: `translateX(${creatorUserTabs.indexOf(activeCU) * 122}px)`,
              }}
            ></div>

            {/* Tab Buttons */}
            {creatorUserTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveCU(tab)}
                className={`relative z-10 w-[110px] px-3 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
                  activeCU === tab ? "text-purple-700" : "text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="w-full relative mt-[80px]">
            {/* Background Image */}
           

            {/* Foreground Content */}
            <div className="relative z-10 flex items-start gap-[50px] justify-center flex-nowrap max-[1024px]:flex-col max-[1024px]:items-center max-[1024px]:gap-[30px]">
              {/* Right Section (moved to the left now) */}
              <div className="relative flex flex-col items-start max-[1024px]:items-center">
                {/* Ellipse + Community Space */}
                <div className="flex relative">
                  <Image
                    className="ml-[100px] mt-[40px] max-[1024px]:mx-auto max-[768px]:w-[120px] max-[480px]:w-[100px]"
                    src="/Ellipse 7.png"
                    alt="Ellipse Image"
                    width={180}
                    height={180}
                  />
                  <div className="w-[180px] h-[47px] bg-white text-[#12141D] text-[8.82px] font-[Inter] border-2 border-white rounded-[7.32px] mt-[60px] ml-[200px] flex items-center gap-[5px] pl-[8px] max-[1024px]:mx-auto max-[1024px]:mt-[30px] max-[768px]:w-[160px] max-[768px]:h-[45px] max-[768px]:text-[7.5px] max-[480px]:w-[140px] max-[480px]:h-[40px] max-[480px]:text-[7px]">
                    <Image src="/Group 6.png" alt="Group Image" width={20.57} height={20.57} />
                    <div>
                      <span>Create your own community</span>
                      <br />
                      <span>Space effortlessly</span>
                    </div>
                  </div>
                </div>

                {/* Create Community Box */}
                <div className="flex justify-end w-full max-[1024px]:justify-center">
                  <div className="bg-white mt-[-40px] border-2 border-white rounded-[10px] p-4 flex flex-col items-center max-w-[22rem] w-full mr-[4rem] max-[1024px]:mr-0">
                    <Image
                      className="mt-3 w-10 h-10"
                      src="/Featured icon.png"
                      alt="Featured icon"
                      width={40}
                      height={40}
                    />
                    <span className="text-center text-[#7816C9] font-bold mt-4 text-[15px] font-[Inter]">
                      Create Community
                    </span>
                    <span className="text-center text-[#12141D] text-[12px] font-[Inter]">
                      Create your first community with Cohorts
                    </span>

                    <span className="text-left text-[#12141D] text-[12px] font-[Inter] mt-4 w-full">
                      Community Name
                    </span>

                    <div className="border border-black w-full h-[36px] text-[10px] font-[Inter] text-[#919191] mt-2 rounded-[7px] flex items-center px-2">
                      Hiking Champs
                    </div>

                    <div className="flex gap-2 w-full mt-4">
                      <button className="flex-1 h-[34px] rounded-[7px] bg-white border border-black text-[#c4c4c4] text-[12px] font-[Inter]">
                        Back
                      </button>
                      <button className="flex-1 h-[34px] rounded-[7px] bg-[#7F56d9] text-[12px] text-white font-[Inter]">
                        Confirm
                      </button>
                    </div>
                  </div>
                </div>

                {/* Ellipse 5 & 6 */}
                <Image
                  className="mb-[270px] ml-[120px] mt-[-50px] max-[1024px]:mx-auto max-[768px]:w-[120px] max-[480px]:w-[100px]"
                  src="/Ellipse 5.png"
                  alt="Ellipse 5"
                  width={150}
                  height={150}
                />
                <Image
                  className="ml-[500px] mt-[-350px] max-[1024px]:mx-auto max-[768px]:w-[120px] max-[480px]:w-[100px]"
                  src="/Ellipse 6.png"
                  alt="Ellipse 6"
                  width={150}
                  height={150}
                />
              </div>

            <div className="flex flex-col text-left max-w-[600px]">
              <span className="bg-gradient-to-r from-white to-[#7816C9] bg-clip-text text-transparent font-bold text-[36px] mt-60">
                Create Your Own Community Space!
              </span>
              <span className="text-white text-[18px] mt-4">
                Launch a brand-new community in under 4 minutes!<br />
                Just name it, pick your type, and you’re ready to bring people in — no<br/>
                tech, no waiting.
              </span>
            </div>

            </div>
          </div> 
          <div className="w-full relative mt-[35px]">
            {/* Background Image */}
         

            {/* Foreground Content */}
            <div className="relative z-10 flex justify-center items-center gap-[50px] flex-wrap mt-[100px] px-[5%]">
              {/* Left (Text) */}
              <div className="flex flex-col text-left max-w-[600px]">
                <span className="bg-gradient-to-r from-white to-[#7816C9] bg-clip-text text-transparent font-[Inter] font-bold text-[36px] leading-[40px]">
                  Engage Members Effortlessly!
                </span>
                <span className="font-[Inter] font-normal text-[18px] leading-[26px] text-white mt-[15px]">
                  Start real conversations, not just content drops!<br />
                  Post updates, polls, media, and more to keep your community active and connected.
                </span>
              </div>

              {/* Right (Image + Members Box) */}
              <div className="relative flex flex-col items-center">
                <div className="absolute w-[292px] h-[113px] -top-[30px] left-[-50px] bg-white rounded-[15px] z-20 flex justify-evenly items-center">
                  <div className="flex flex-col items-center">
                    <span className="text-[#7816C9] font-semibold text-[23px]">2568</span>
                    <span className="text-[#932CE8] text-[14px]">Total Members</span>
                    <div className="w-[68px] h-[6px] bg-[#AD9FB64F] rounded"></div>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-[#7816C9] font-semibold text-[23px]">1654</span>
                    <span className="text-[#932CE8] text-[14px]">Active Members</span>
                    <div className="w-[68px] h-[6px] bg-[#AD9FB64F] rounded"></div>
                  </div>
                </div>
                <Image
                  src="/Rectangle 2074.png"
                  alt="Community Box"
                  width={373}
                  height={363}
                  className="rounded-[10px] mt-[50px]"
                />
                <Image
                  src="/Locked.png"
                  alt="Locked"
                  width={342}
                  height={296}
                  className="absolute top-60 left-[170px] z-20"
                />
              </div>
            </div>
          </div>


          {/* 3️⃣ Host Live Events */}
          <div className="flex justify-center items-center gap-[50px] flex-wrap mt-[100px] px-[5%]">
            <div className="relative flex flex-col items-center">
              <div className="absolute w-[147px] h-[70px] top-[40px] -left-15 bg-white rounded-[15px] z-20 flex justify-evenly items-center">
                <Image src="/hello.png" alt="Call Icon" width={42} height={42} />
                <div>
                  <span className="text-[#7816C9] font-semibold text-[8px]">SCHEDULE A CALL</span>
                  <div className="w-[68px] h-[7px] bg-[#AD9FB64F] rounded mt-1"></div>
                  <div className="w-[68px] h-[7px] bg-[#AD9FB64F] rounded mt-1"></div>
                </div>
              </div>
              <Image src="/Rectangle 18029.png" alt="Event Image" width={373} height={363} className="rounded-[10px] mt-[50px]" />
              <Image src="/Locked20.png" alt="Locked Icon" width={321} height={257} className="absolute top-60 -left-40 z-20" />
              <Image src="/Calendar.png" alt="Calendar Icon" width={158} height={227} className="absolute -top-0 left-67 z-20" />
            </div>
            <div className="flex flex-col text-left max-w-[600px]">
              <span className="bg-gradient-to-r from-white to-[#7816C9] bg-clip-text text-transparent font-bold text-[36px]">
                Host Live Events and Gatherings!
              </span>
              <span className="text-white text-[18px] mt-4">
                Run live sessions, Q&As, and community calls - directly inside your space.<br />
                No Zoom links. No third-party tools. Just click and connect.
              </span>
            </div>
          </div>


          {/* 4️⃣ Share Exclusive Content */}
          <div className="w-full relative mt-[35px]">

            {/* Foreground Content */}
            <div className="relative z-10 flex justify-center items-center gap-[50px] flex-wrap mt-[100px] px-[5%]">
              {/* Left (Text) */}
              <div className="flex flex-col text-left max-w-[600px]">
                <span className="bg-gradient-to-r from-white to-[#7816C9] bg-clip-text text-transparent font-bold text-[36px]">
                  Share Exclusive Content<br/>
                  Securely!
                </span>
                <span className="text-white text-[18px] mt-4">
                  Upload and organise your premium content - Videos & courses -<br />
                  with built-in access control and no content leaks.
                </span>
              </div>

              {/* Right (Image + Floating Elements) */}
              <div className="relative flex flex-col items-center">
                <Image
                  src="/Locked40.png"
                  alt="Content Image"
                  width={373}
                  height={363}
                  className="rounded-[10px] mt-[50px]"
                />
                <Image
                  src="/Frame 1618873238.png"
                  alt="Frame Icon"
                  width={250}
                  height={217}
                  className="absolute -top-10 left-[370px] z-20"
                />
                <Image
                  src="/Group 182.png"
                  alt="Group Icon"
                  width={75}
                  height={33}
                  className="absolute top-[180px] left-[370px] z-20"
                />
              </div>
            </div>
          </div>


          {/* 5️⃣ Leaderboards */}
          <div className="flex justify-center items-center gap-[50px] flex-wrap mt-[100px] px-[5%]">
            <div className="relative">
              <Image src="/Locked100.png" alt="Leaderboard Image" width={373} height={363} className="rounded-[10px]" />
              <Image src="/total expense.png" alt="Expense Icon" width={229} height={89} className="absolute -top-23 left-45" />
            </div>
            <div className="flex flex-col text-left max-w-[600px]">
              <span className="bg-gradient-to-r from-white to-[#7816C9] bg-clip-text text-transparent font-bold text-[36px]">
                Inspire Participation with Leaderboards!
              </span>
              <span className="text-white text-[18px] mt-4">
                Turn your top members into ambassadors.<br />
                Use gamification and leaderboard systems to reward activity, loyalty, and contribution.
              </span>
            </div>
          </div>


          {/* 6️⃣ Monetise Community */}
          <div className="relative w-full mt-[100px] px-[5%]">
            {/* Background Vector Image */}
            <Image
              src="/Vector (3000).png"
              alt="Vector Image"
              width={2500}
              height={435.31}
              className="absolute top-0 left-0 w-full h-auto z-0 pointer-events-none"
              style={{ objectFit: "cover" }}
            />

            {/* Foreground Content */}
            <div className="relative z-10 flex justify-center items-center gap-[50px] flex-wrap">
              {/* Left (Text) */}
              <div className="flex flex-col text-left max-w-[600px]">
                <span className="bg-gradient-to-r from-white to-[#7816C9] bg-clip-text text-transparent font-bold text-[36px]">
                  Monetise Your Community, Your Way!
                </span>
                <span className="text-white text-[18px] mt-4">
                  Charge for memberships, content, or events - or earn passively <br />
                  through native ads. With Cohorts App, you choose how to monetize without giving up control.
                </span>
              </div>

              {/* Right (Image + Overlay) */}
              <div className="relative">
                <div className="bg-white rounded-[25px] p-4 flex items-center justify-center w-[353px] h-[250px]">
                  <Image
                    src="/Content.png"
                    alt="Content Image"
                    width={353}
                    height={265}
                    className="rounded-[10px]"
                  />
                </div>
                <Image
                  src="/Group 200.png"
                  alt="Group Icon"
                  width={309}
                  height={194}
                  className="absolute -top-30 left-45"
                />
              </div>
            </div>
          </div>

        </main>
      </div>

      <section className="text-center mb-16 mt-[80px]">
        <div className="inline-block px-4 py-1 bg-white text-purple-700 rounded-full text-xs  mb-2">
          FAQ
        </div>

        <h1 className="text-4xl md:text-4xl font-bold mb-4 bg-clip-text text-white">
          The 3 Pillars of{" "}
          <span className="bg-[url('/textbg.png')] bg-contain bg-no-repeat bg-bottom inline-block pb-4 ">
            Powerful Communities
          </span>
        </h1>
        <div className="relative inline-flex bg-gradient-to-r from-[#781BC6] to-[#1E0533] h-15 rounded-full p-2 mt-6">
          <div
            className={`absolute top-1 bottom-1 left-1  transition-all duration-300 ease-in-out bg-white rounded-full w-29`}
            style={{
              transform: `translateX(${tabs.indexOf(activeTab) * 112}px)`,
            }}
          ></div>

          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative z-10 w-28 px-3 pr-1 py-4 rounded-full font-semibold text-sm transition-all duration-300 ${
                activeTab === tab ? "text-purple-700" : "text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 text-sm md:text-base">
        <div className="space-y-20">
          <div>
            <div className="absolute flex-col h-25 !w-[.3%] bg-[#474747]"></div>
            <h3 className="ml-3 font-bold text-lg mb-1">
              4-Minute Launch Flow!
            </h3>
            <p className="ml-3">
              Start your own branded community space in just a few clicks. No
              clutter, no friction.
            </p>
          </div>
          <div>
            <div className="absolute flex-col h-25 w-[.3%] bg-[#474747]"></div>
            <h3 className="ml-3 font-bold text-lg mb-1">
              Multi-Format Content Hosting!
            </h3>
            <p className="ml-3">
              Host videos, PDFs, modules, and discussions in one seamless place.
            </p>
          </div>
        </div>
        <div className="space-y-20">
          <div>
            <div className="absolute flex-col h-25 w-[.3%] bg-[#474747]"></div>
            <h3 className="ml-3 font-bold text-lg mb-1">
              Private Communities!
            </h3>
            <p className="ml-3">
              Limit access to select members, teams, or internal circles –
              perfect for exclusivity.
            </p>
          </div>
          <div>
            <div className="absolute flex-col h-25 w-[.3%] bg-[#474747]"></div>
            <h3 className="ml-3 font-bold text-lg mb-1">
              Free or Paid Access!
            </h3>
            <p className="ml-3">
              Decide how your community lives: open to all or gated behind
              membership.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-20 px-4">
        <div className="flex flex-col lg:flex-row justify-center items-start gap-50">
          <div className="bg-white rounded-2xl shadow-xl p-10 w-100  max-w-lg text-center">
            <div className="w-12 h-1 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-100 to-white flex items-center justify-center">
              <Image
                src="/group-of-people-svgrepo-com.svg"
                width={35}
                height={35}
                alt="Community Icon"
              />
            </div>
            <h2 className="text-2xl font-semibold text-purple-700 mb-2">
              Create Community
            </h2>
            <p className="text-gray-500 mb-6 text-sm">
              Create your first community with Cohorts
            </p>
            <div className="text-left mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Community Name
              </label>
              <input
                type="text"
                value={communityName}
                onChange={(e) => setCommunityName(e.target.value)}
                className="w-full text-purple-700 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div className="flex justify-between mt-6 space-x-4">
              <button className="flex-1 py-2 rounded-lg border border-gray-300 text-gray-400 font-semibold cursor-not-allowed bg-gray-100">
                Back
              </button>
              <button className="flex-1 py-2 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-700 transition">
                Confirm
              </button>
            </div>
          </div>

          <div className="bg-white text-black rounded-xl shadow-lg p-6 w-100 max-w-lg">
            <div className="flex space-x-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-purple-500" />
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <div className="w-3 h-3 rounded-full bg-pink-500" />
            </div>
            <h2 className="text-xl font-semibold mb-4">Module 1</h2>
            <div className="space-y-5">
              {files.map((file, index) => (
                <div key={index} className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div
                      className={`w-12 h-12 flex items-center justify-center rounded-full text-white ${file.color}`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 6h16M4 12h16M4 18h10"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-base">{file.name}</p>
                      <div className="w-56 h-2 bg-gray-200 rounded-full mt-1" />
                    </div>
                  </div>
                  <div className="text-gray-400 text-xl cursor-pointer">⋮</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-center items-center mt-20 h-30 gap-10">
          <div className="bg-white rounded-2xl shadow-md p-5 w-72 h-22 mt-40 mr-10 flex items-center justify-between">
            <div>
              <h3 className="text-gray-700 font-semibold text-sm mb-2">
                Total Revenue
              </h3>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-bold text-gray-900">$520</span>
                <span className="text-green-500 font-semibold text-sm">
                  +12%
                </span>
              </div>
            </div>

            <div className="flex items-end gap-1 h-20 ml-2">
              <div className="w-2.5 h-8 rounded-full bg-gradient-to-t from-purple-500 to-purple-200" />
              <div className="w-2.5 h-14 rounded-full bg-gradient-to-t from-purple-500 to-purple-200" />
              <div className="w-2.5 h-16 rounded-full bg-gradient-to-t from-purple-500 to-purple-200" />
              <div className="w-2.5 h-12 rounded-full bg-gradient-to-t from-purple-500 to-purple-200" />
              <div className="w-2.5 h-10 rounded-full bg-gradient-to-t from-purple-500 to-purple-200" />
            </div>
          </div>

          <div className="w-full max-w-2xl">
            <Image
              src="/image.png"
              alt="Video Call"
              width={2600}
              height={2400}
              className="rounded-xl w-full object-cover"
            />
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 w-90 max-w-sm flex items-center space-x-5 h-30">
            <div className="w-14 h-14 flex items-center justify-center bg-red-500 rounded-full text-white text-xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M6.62 10.79a15.054 15.054 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21c1.21.49 2.53.76 3.89.76a1 1 0 011 1v3.5a1 1 0 01-1 1C10.42 22.5 1.5 13.58 1.5 2a1 1 0 011-1h3.5a1 1 0 011 1c0 1.36.26 2.68.76 3.89a1 1 0 01-.21 1.11l-2.2 2.2z" />
                <path
                  d="M20 2v4M22 4h-4"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-purple-900 font-bold uppercase text-base mb-2">
                Schedule a Call
              </h3>
              <div className="space-y-2">
                <div className="h-3 w-45 bg-gray-200 rounded-full" />
                <div className="h-3 w-30 bg-gray-200 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="text-center mb-16 relative mt-50 flex justify-center items-center">
        <input
          type="button"
          className="inline-block px-4 py-3 h-10 bg-purple-700 rounded-xl text-xs font-semibold "
          value="“Get Started for Free”"
        />
      </div>
      <section>
        <div className=" w-screen px-4 relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
          <Image
            src="/asia.png"
            alt="Asia Map"
            width={1000}
            height={50}
            className="w-full"
          />
        </div>
      </section>
      <section className="relative bg-[#0E100F] overflow-hidden rounded-[86px]  my-16 py-12 lg:py-20 text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="/iphonebgvector.png"
            alt=""
            layout="fill"
            objectFit="cover"
            className="opacity-70"
          />
        </div>

        <div className="relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-20">
          <div className="flex-1 text-center lg:text-left px-15">
            <h1 className="text-3xl lg:text-4xl font-bold leading-snug mb-6">
              Unlock the Potential of Your <br className="hidden lg:inline" />
              Community with Cohorts App!
            </h1>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <button className="bg-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-purple-700 transition">
                Get started
              </button>
              <button className="border border-white text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-white hover:text-black transition">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M4 4l12 6-12 6z" />
                </svg>
                Schedule a demo
              </button>
            </div>
          </div>

          <div className="flex-1 h-[270px] relative w-full max-w-[320px]">
            <Image
              src="/iphone.png"
              alt="App Screenshot"
              width={220}
              height={700}
              className="rounded-xl z-10 relative"
            />

            <div className="absolute top-10 -left-20 bg-[#111] rounded-xl shadow-lg px-5 py-4 w-32 h-32 z-20 text-white border border-[#333]">
              <div className="flex space-x-1 mb-2">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                <span className="w-2 h-2 bg-pink-500 rounded-full" />
                <span className="w-2 h-2 bg-blue-500 rounded-full" />
              </div>
              <p className="text-lg font-semibold">100,000k</p>
              <p className="text-sm text-gray-400">Users on waitlist</p>
            </div>

            <div className="absolute -bottom-6 left-28 z-20 -translate-x-1/2 bg-white text-black rounded-xl shadow-lg p-4 flex justify-between text-center w-[300px]">
              <div>
                <p className="text-xs text-black">Total Members</p>
                <p className="font-bold text-lg">867</p>
                <div className="w-20 rounded-full bg-gray-300 h-1">
                  <div className="w-17 rounded-full bg-[#5840B8] h-1"></div>
                </div>
              </div>
              <div>
                <p className="text-xs text-black">Active Members</p>
                <p className="font-bold text-lg">740</p>
                <div className="w-20 rounded-full bg-gray-300 h-1">
                  <div className="w-14 rounded-full bg-[#4DC5FC] h-1"></div>
                </div>
              </div>
              <div>
                <p className="text-xs text-black">Revenue</p>
                <p className="font-bold text-lg ">$890</p>
                <div className="w-20 rounded-full bg-gray-300 h-1">
                  <div className="w-10 rounded-full bg-[#5EBB0F] h-1"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black text-purple-700 py-16 px-4">
        <div className="text-center mb-10">
          <div className="inline-block px-4 py-1 bg-white rounded-full text-xs  mb-2">
            FAQ
          </div>
          <h2 className="text-xl md:text-xl font-bold text-white">
            Frequently{" "}
            <span className="bg-[url('/textbg.png')] bg-contain bg-no-repeat bg-bottom inline-block pb-1">
              Asked Questions
            </span>
          </h2>
        </div>

        <div className="max-w-7xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`border border-white/30 rounded-lg transition-all ${
                openIndex === index ? "bg-white/10" : "bg-black"
              }`}
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex justify-between items-center text-left px-5 py-4 font-medium text-white focus:outline-none"
              >
                <span>{faq.question}</span>
                {openIndex === index ? (
                  <MinusIcon className="w-5 h-5 text-white" />
                ) : (
                  <PlusIcon className="w-5 h-5 text-white" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-5 pb-4 text-sm text-white/80">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-black text-white pt-16 px-6">
        <div className="max-w-8xl mx-auto grid md:grid-cols-6 gap-8 border-b border-white/20 pb-10">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <Image src="/Logo.png" width={28} height={28} alt="logo" />
              <span className="text-sm font-semibold">COHORTS APP</span>
            </div>
            <p className="text-sm text-white/70">
              Cohorts App is the all-in-one platform to build powerful online
              communities, host content, and monetize without limits!
            </p>

            <div className="flex gap-4 mt-4">
              <div className="flex gap-4 mt-4">
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="hover:opacity-80"
                >
                  <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.89-2.38c-.84.5-1.76.86-2.75 1.05a4.28 4.28 0 00-7.29 3.9 12.14 12.14 0 01-8.8-4.46 4.28 4.28 0 001.32 5.7A4.21 4.21 0 012 9.7v.05a4.29 4.29 0 003.43 4.2 4.28 4.28 0 01-1.93.07 4.28 4.28 0 004 3 8.58 8.58 0 01-5.3 1.83c-.34 0-.67-.02-1-.06a12.1 12.1 0 006.57 1.92c7.88 0 12.2-6.53 12.2-12.2v-.56A8.7 8.7 0 0024 4.6a8.52 8.52 0 01-2.54.7z" />
                  </svg>
                </a>

                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:opacity-80"
                >
                  <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                    <path d="M22.68 0H1.32A1.32 1.32 0 000 1.32v21.36A1.32 1.32 0 001.32 24h11.5v-9.3H9.69v-3.62h3.13V8.41c0-3.1 1.9-4.79 4.67-4.79 1.33 0 2.48.1 2.81.14v3.25h-1.93c-1.52 0-1.82.72-1.82 1.78v2.33h3.63l-.47 3.62h-3.16V24h6.2A1.32 1.32 0 0024 22.68V1.32A1.32 1.32 0 0022.68 0z" />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:opacity-80"
                >
                  <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                    <path d="M19 0h-14C2.24 0 1 1.24 1 3v18c0 1.76 1.24 3 3 3h14c1.76 0 3-1.24 3-3V3c0-1.76-1.24-3-3-3zM7.5 20.5h-3V9h3v11.5zM6 7.5C4.9 7.5 4 6.6 4 5.5S4.9 3.5 6 3.5 8 4.4 8 5.5 7.1 7.5 6 7.5zm14.5 13h-3v-5.5c0-1.4-.5-2.4-1.9-2.4s-2.2 1.1-2.2 2.4v5.5h-3V9h3v1.6c.4-.8 1.6-1.8 3.3-1.8 2.4 0 4.1 1.6 4.1 5v6.7z" />
                  </svg>
                </a>

                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="hover:opacity-80"
                >
                  <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                    <path d="M23.5 6.2s-.2-1.7-.8-2.5c-.8-.8-1.6-.8-2-1C17.5 2 12 2 12 2s-5.5 0-8.7.6c-.5.2-1.2.2-2 1C.2 4.5 0 6.2 0 6.2S0 8 0 9.8v1.7C0 13.2 0 15 0 15s.2 1.7.8 2.5c.8.8 1.9.8 2.4.9 1.8.1 7.8.5 8.8.5s5.5 0 8.7-.6c.5-.2 1.2-.2 2-1 .6-.8.8-2.5.8-2.5s.1-1.8.1-3.6v-1.8c-.1-1.7-.1-3.5-.1-3.5zM9.5 14.3V8.7L15.3 11l-5.8 3.3z" />
                  </svg>
                </a>
              </div>
            </div>

            <h1 className="text-4xl font-bold mt-6 text-purple-900">COHORTS</h1>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Navigate</h4>
            <ul className="space-y-1 text-sm text-white/80">
              <li>
                <Link href="#">Home</Link>
              </li>
              <li>
                <Link href="#">About Us</Link>
              </li>
              <li>
                <Link href="#">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Support Us</h4>
            <ul className="space-y-1 text-sm text-white/80">
              <li>
                <Link href="#">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Resources</h4>
            <ul className="space-y-1 text-sm text-white/80">
              <li>
                <Link href="#">Community</Link>
              </li>
              <li>
                <Link href="#">Contact</Link>
              </li>
              <li>
                <Link href="#">Terms of Service</Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-1">
            <h4 className="font-semibold mb-2">Contact US</h4>
            <p className="text-sm text-white/80 mb-3">info@cohortsapp.com</p>
            <button className="bg-gradient-to-t from-purple-950 to-purple-500 text-white font-semibold text-sm py-2 px-4 rounded-full hover:opacity-90">
              Help Center
            </button>
          </div>
        </div>

        <div className="max-w-8xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-white/70 py-6">
          <p>© 2025 – OYM LABS PRIVATE LIMITED, ALL RIGHTS RESERVED.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <Link href="#" className="hover:text-white">
              Terms & Conditions
            </Link>
            <Link href="#" className="hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
