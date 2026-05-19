import { useState, useEffect, useRef } from "react";

const CARDS = [
  { id:1, block:"01", expression:"Can I", situation:"무언가를 요구하거나 요청할 때", example:"Can I have the chicken, please?", example2:"Can I use your phone?", example3:"Can I ask you something?", korean:"~해도 될까요? / ~주시겠어요?" },
  { id:2, block:"02", expression:"Could you please", situation:"정중하게 부탁하거나 요청할 때", example:"Could you please pass the salt?", example2:"Could you please help me with this?", example3:"Could you please speak more slowly?", korean:"~해 주시겠어요? (정중한 부탁)" },
  { id:3, block:"03", expression:"I have to", situation:"무언가를 해야 할 때", example:"I have to finish this report.", example2:"I have to leave early today.", example3:"I have to call my mom.", korean:"~해야 해요" },
  { id:4, block:"04", expression:"I want to", situation:"무언가를 원하거나 하고 싶을 때", example:"I want to travel the world.", example2:"I want to learn Spanish.", example3:"I want to try that restaurant.", korean:"~하고 싶어요" },
  { id:5, block:"05", expression:"I want you to", situation:"다른 사람에게 무언가를 하도록 요청할 때", example:"I want you to clean your room.", example2:"I want you to meet my friend.", example3:"I want you to be honest with me.", korean:"당신이 ~해줬으면 해요" },
  { id:6, block:"06", expression:"Do you want to", situation:"상대방에게 무엇을 하고 싶은지 물어볼 때", example:"Do you want to go to the movies?", example2:"Do you want to grab lunch?", example3:"Do you want to take a break?", korean:"~하고 싶어요? / ~할래요?" },
  { id:7, block:"07", expression:"Do you want me to", situation:"자신이 무엇을 해줄지 물어볼 때", example:"Do you want me to help you with that?", example2:"Do you want me to pick you up?", example3:"Do you want me to call the doctor?", korean:"제가 ~해 드릴까요?" },
  { id:8, block:"08", expression:"I'm", situation:"자신의 상태나 감정을 나타낼 때", example:"I'm excited about the trip.", example2:"I'm so tired today.", example3:"I'm ready to go.", korean:"저는 ~해요 (상태/감정 표현)" },
  { id:9, block:"09", expression:"I'm going to", situation:"미래에 할 일을 말할 때", example:"I'm going to visit my grandparents this weekend.", example2:"I'm going to start exercising.", example3:"I'm going to cook dinner tonight.", korean:"~할 거예요 (계획/의도)" },
  { id:10, block:"10", expression:"Let's", situation:"함께 무언가를 하자고 제안할 때", example:"Let's go for a walk in the park.", example2:"Let's watch a movie tonight.", example3:"Let's try that new restaurant.", korean:"~하자 (함께 제안)" },
  { id:11, block:"11", expression:"I'd like to", situation:"상대방에게 하고 싶은 것을 말할 때", example:"I'd like to order the pasta, please.", example2:"I'd like to make a reservation.", example3:"I'd like to speak to the manager.", korean:"~하고 싶어요 (정중한 표현)" },
  { id:12, block:"12", expression:"Would you like to", situation:"상대방에게 무언가를 제안할 때", example:"Would you like to join us for dinner?", example2:"Would you like to take a seat?", example3:"Would you like to try some?", korean:"~하시겠어요? (정중한 제안)" },
  { id:13, block:"13", expression:"I've been", situation:"과거부터 현재까지 계속해 온 일을 말할 때", example:"I've been studying English for three years.", example2:"I've been waiting for you.", example3:"I've been feeling great lately.", korean:"(계속) ~해 왔어요" },
  { id:14, block:"14", expression:"Have you ever", situation:"과거부터 현재까지의 경험을 물어볼 때", example:"Have you ever been to Paris?", example2:"Have you ever tried sushi?", example3:"Have you ever seen a shooting star?", korean:"~해 본 적 있어요?" },
  { id:15, block:"15", expression:"I think", situation:"자기 생각이나 의견을 말할 때", example:"I think it's a great opportunity for us.", example2:"I think we should leave now.", example3:"I think you're right.", korean:"~라고 생각해요" },
  { id:16, block:"16", expression:"How do you", situation:"상대방에게 방법을 물어볼 때", example:"How do you make this dish?", example2:"How do you feel about that?", example3:"How do you say this in English?", korean:"어떻게 ~해요?" },
  { id:17, block:"17", expression:"I can't wait to", situation:"어떤 일을 매우 기대할 때", example:"I can't wait to see you.", example2:"I can't wait to go on vacation.", example3:"I can't wait to try the new menu.", korean:"~가 너무 기대돼요 / 빨리 ~하고 싶어요" },
  { id:18, block:"18", expression:"Do you mind if", situation:"상대방에게 허락을 구할 때", example:"Do you mind if I open the window?", example2:"Do you mind if I sit here?", example3:"Do you mind if I turn off the light?", korean:"~해도 괜찮을까요?" },
  { id:19, block:"19", expression:"I'm not sure if", situation:"상대방에게 확신이 없다고 말할 때", example:"I'm not sure if this is the right way.", example2:"I'm not sure if I can make it.", example3:"I'm not sure if she knows.", korean:"~인지 잘 모르겠어요" },
  { id:20, block:"20", expression:"I was wondering if", situation:"정중하게 질문하거나 요청할 때", example:"I was wondering if you could help me.", example2:"I was wondering if you'd like to join us.", example3:"I was wondering if this seat is taken.", korean:"혹시 ~해 주실 수 있을까요? (조심스러운 부탁)" },
  { id:21, block:"21", expression:"I'm interested in", situation:"무언가에 관심이 있을 때", example:"I'm interested in learning Spanish.", example2:"I'm interested in this job position.", example3:"I'm interested in your proposal.", korean:"~에 관심이 있어요" },
  { id:22, block:"22", expression:"I'm bored with", situation:"지루함을 나타낼 때", example:"I'm bored with this movie.", example2:"I'm bored with my routine.", example3:"I'm bored with doing the same thing.", korean:"~가 지루해요" },
  { id:23, block:"23", expression:"I ended up", situation:"최종적으로 일이 어떻게 되었는지 설명할 때", example:"I ended up cooking dinner myself.", example2:"I ended up staying home.", example3:"I ended up missing the train.", korean:"결국 ~하게 됐어요" },
  { id:24, block:"24", expression:"I can't help", situation:"어떤 행동을 멈출 수 없을 때", example:"I can't help laughing.", example2:"I can't help thinking about it.", example3:"I can't help feeling nervous.", korean:"~하지 않을 수가 없어요" },
  { id:25, block:"25", expression:"It's difficult to", situation:"어떤 일을 하는 게 어려울 때", example:"It's difficult to concentrate with all this noise.", example2:"It's difficult to say no.", example3:"It's difficult to find parking here.", korean:"~하기가 어려워요" },
  { id:26, block:"26", expression:"I look forward to", situation:"무언가를 기대할 때", example:"I look forward to meeting you.", example2:"I look forward to hearing from you.", example3:"I look forward to working with you.", korean:"~를 기대하고 있어요" },
  { id:27, block:"27", expression:"I used to", situation:"과거의 습관이나 행동을 말할 때", example:"I used to play basketball every weekend.", example2:"I used to live in New York.", example3:"I used to drink coffee every morning.", korean:"예전에는 ~했었어요 (지금은 아님)" },
  { id:28, block:"28", expression:"I am used to", situation:"어떤 일에 익숙하다고 말할 때", example:"I am used to waking up early.", example2:"I am used to the cold weather.", example3:"I am used to working long hours.", korean:"~에 익숙해요" },
  { id:29, block:"29", expression:"It depends on", situation:"상황에 따라 다를 때", example:"It depends on the weather.", example2:"It depends on how you look at it.", example3:"It depends on your budget.", korean:"~에 따라 달라요" },
  { id:30, block:"30", expression:"I'm supposed to", situation:"해야 할 의무나 약속을 말할 때", example:"I'm supposed to meet her at 3.", example2:"I'm supposed to finish this by Friday.", example3:"I'm supposed to call him back.", korean:"~하기로 되어 있어요" },
  { id:31, block:"31", expression:"I'd rather", situation:"더 선호하는 것을 말할 때", example:"I'd rather stay home tonight.", example2:"I'd rather walk than take the bus.", example3:"I'd rather have tea than coffee.", korean:"차라리 ~하는 게 나아요" },
  { id:32, block:"32", expression:"I might", situation:"가능성이나 불확실함을 말할 때", example:"I might be late to the meeting.", example2:"I might go to the gym later.", example3:"I might need your help.", korean:"~할 수도 있어요" },
  { id:33, block:"33", expression:"I should", situation:"해야 한다고 생각할 때", example:"I should call my parents more often.", example2:"I should get some rest.", example3:"I should apologize to her.", korean:"~해야 할 것 같아요" },
  { id:34, block:"34", expression:"I feel like", situation:"기분이나 느낌을 표현할 때", example:"I feel like going for a walk.", example2:"I feel like something is wrong.", example3:"I feel like eating pizza.", korean:"~하고 싶은 느낌이에요 / ~한 것 같아요" },
  { id:35, block:"35", expression:"Make sure to", situation:"중요한 것을 잊지 않도록 당부할 때", example:"Make sure to lock the door.", example2:"Make sure to bring your ID.", example3:"Make sure to call me when you arrive.", korean:"꼭 ~하세요 (당부)" },
  { id:36, block:"36", expression:"I'm afraid", situation:"안 좋은 소식을 전하거나 걱정을 말할 때", example:"I'm afraid I can't make it tonight.", example2:"I'm afraid we're out of stock.", example3:"I'm afraid that's not possible.", korean:"유감이지만 ~해요 / ~가 걱정돼요" },
  { id:37, block:"37", expression:"It turns out", situation:"예상과 다른 결과를 말할 때", example:"It turns out he was right all along.", example2:"It turns out the store was closed.", example3:"It turns out I left my keys at home.", korean:"알고 보니 ~였어요 / 결국 ~으로 밝혀졌어요" },
  { id:38, block:"38", expression:"I'm in the mood for", situation:"현재 하고 싶은 것을 말할 때", example:"I'm in the mood for some pizza.", example2:"I'm in the mood for a walk.", example3:"I'm in the mood for watching a comedy.", korean:"지금 ~하고 싶은 기분이에요" },
  { id:39, block:"39", expression:"There's no way", situation:"불가능하다고 단호하게 말할 때", example:"There's no way I'm doing that.", example2:"There's no way we can finish in time.", example3:"There's no way he said that.", korean:"절대 ~할 수 없어요 / ~일 리가 없어요" },
  { id:40, block:"40", expression:"I'm running out of", situation:"무언가가 부족해지고 있을 때", example:"I'm running out of time.", example2:"I'm running out of patience.", example3:"I'm running out of ideas.", korean:"~가 부족해지고 있어요 / ~가 다 떨어져 가요" },
  { id:41, block:"41", expression:"I can't believe", situation:"믿기 어렵거나 놀라울 때", example:"I can't believe how fast time flies.", example2:"I can't believe you did that!", example3:"I can't believe it's already December.", korean:"~라는 게 믿기지 않아요" },
  { id:42, block:"42", expression:"It's been a while", situation:"오랜만에 만나거나 오랜 시간이 지났을 때", example:"It's been a while since we last talked.", example2:"It's been a while since I visited.", example3:"It's been a while since I had this.", korean:"~한 지 꽤 됐네요 / 오랜만이에요" },
  { id:43, block:"43", expression:"I'm having trouble", situation:"어려움을 겪고 있을 때", example:"I'm having trouble sleeping lately.", example2:"I'm having trouble understanding this.", example3:"I'm having trouble with the new software.", korean:"~하는 데 어려움을 겪고 있어요" },
  { id:44, block:"44", expression:"What if", situation:"가정 상황을 말하거나 제안할 때", example:"What if we try a different approach?", example2:"What if she doesn't show up?", example3:"What if I told you the truth?", korean:"만약 ~한다면 어떨까요? / ~하면 어떻게 될까?" },
  { id:45, block:"45", expression:"I'm about to", situation:"막 ~하려고 할 때", example:"I'm about to head out.", example2:"I'm about to make dinner.", example3:"I'm about to call you.", korean:"막 ~하려던 참이에요" },
  { id:46, block:"46", expression:"I wish", situation:"현실과 다른 바람을 말할 때", example:"I wish I could travel more.", example2:"I wish I had more time.", example3:"I wish you were here.", korean:"~이면 좋겠어요 / ~이었으면..." },
  { id:47, block:"47", expression:"There's no point in", situation:"의미 없는 일을 말할 때", example:"There's no point in arguing about it.", example2:"There's no point in waiting.", example3:"There's no point in worrying.", korean:"~해봤자 소용없어요" },
  { id:48, block:"48", expression:"I'm not in the mood", situation:"하고 싶지 않을 때", example:"I'm not in the mood for going out.", example2:"I'm not in the mood to talk.", example3:"I'm not in the mood for jokes.", korean:"~할 기분이 아니에요" },
  { id:49, block:"49", expression:"I'd be happy to", situation:"기꺼이 도와주겠다고 말할 때", example:"I'd be happy to help you with that.", example2:"I'd be happy to answer your questions.", example3:"I'd be happy to give you a ride.", korean:"기꺼이 ~해 드릴게요" },
  { id:50, block:"50", expression:"I can't afford to", situation:"시간, 돈, 여유가 없을 때", example:"I can't afford to miss this opportunity.", example2:"I can't afford to buy a new car.", example3:"I can't afford to waste any more time.", korean:"~할 여유가 없어요" },
  { id:51, block:"51", expression:"It's worth", situation:"가치가 있다고 말할 때", example:"It's worth trying.", example2:"It's worth the wait.", example3:"It's worth every penny.", korean:"~할 가치가 있어요" },
  { id:52, block:"52", expression:"I'm looking forward to", situation:"앞으로의 일을 기대할 때", example:"I'm looking forward to the weekend.", example2:"I'm looking forward to seeing you.", example3:"I'm looking forward to the challenge.", korean:"~를 기대하고 있어요 (설레는 기대)" },
  { id:53, block:"53", expression:"I keep", situation:"계속 반복되는 행동을 말할 때", example:"I keep forgetting to bring my umbrella.", example2:"I keep making the same mistake.", example3:"I keep thinking about that movie.", korean:"계속 ~하게 돼요" },
  { id:54, block:"54", expression:"I tend to", situation:"어떤 경향이 있을 때", example:"I tend to overthink things.", example2:"I tend to wake up late on weekends.", example3:"I tend to talk too fast when I'm nervous.", korean:"~하는 경향이 있어요" },,
// ── 55~100 ──
  { id:55, block:"55", expression:"I'm excited about", situation:"어떤 일에 대해 신나거나 기대될 때", example:"I'm excited about the trip.", example2:"I'm excited about the new project.", example3:"I'm excited about meeting you.", korean:"~에 대해 신나요 / 기대돼요" },
  { id:56, block:"56", expression:"I'm disappointed in", situation:"어떤 사람이나 일에 대해 실망했을 때", example:"I'm disappointed in you.", example2:"I'm disappointed in the results.", example3:"I'm disappointed in how things turned out.", korean:"~에 실망했어요" },
  { id:57, block:"57", expression:"I'm grateful for", situation:"어떤 일이나 사람에 대해 감사할 때", example:"I'm grateful for your help.", example2:"I'm grateful for this opportunity.", example3:"I'm grateful for everything you've done.", korean:"~에 감사해요" },
  { id:58, block:"58", expression:"I can't believe", situation:"어떤 일에 대해 놀라움을 나타낼 때", example:"I can't believe it's already December.", example2:"I can't believe how fast time flies.", example3:"I can't believe you did that!", korean:"~라는 게 믿기지 않아요" },
  { id:59, block:"59", expression:"I'm afraid of", situation:"어떤 것에 대해 두려움을 나타낼 때", example:"I'm afraid of spiders.", example2:"I'm afraid of flying.", example3:"I'm afraid of making mistakes.", korean:"~이 무서워요 / ~가 두려워요" },
  { id:60, block:"60", expression:"I regret", situation:"어떤 일에 대해 후회할 때", example:"I regret my decision.", example2:"I regret not studying harder.", example3:"I regret saying that to her.", korean:"~을 후회해요" },
  { id:61, block:"61", expression:"I happen to", situation:"우연히 어떤 일을 하게 되었을 때", example:"I happen to know her.", example2:"I happen to have an extra ticket.", example3:"I happen to be free this weekend.", korean:"우연히 ~하게 됐어요 / 마침 ~해요" },
  { id:62, block:"62", expression:"I was about to", situation:"막 무엇인가를 하려고 했을 때", example:"I was about to call you.", example2:"I was about to leave.", example3:"I was about to say the same thing.", korean:"막 ~하려던 참이었어요" },
  { id:63, block:"63", expression:"I was going to", situation:"어떤 일을 하려고 했지만 못했을 때", example:"I was going to call you.", example2:"I was going to mention that.", example3:"I was going to apologize.", korean:"~하려고 했었는데 (못 했어요)" },
  { id:64, block:"64", expression:"It's as good as", situation:"어떤 것이 다른 것만큼 좋거나 동일할 때", example:"It's as good as everyone says.", example2:"It's as good as new.", example3:"It's as good as it gets.", korean:"~만큼 좋아요 / ~나 마찬가지예요" },
  { id:65, block:"65", expression:"It's hard for me to", situation:"어떤 일을 하는 것이 어렵게 느껴질 때", example:"It's hard for me to concentrate.", example2:"It's hard for me to say no.", example3:"It's hard for me to believe that.", korean:"저한테는 ~하기가 어려워요" },
  { id:66, block:"66", expression:"How do you feel about", situation:"어떤 일이나 상황에 대한 의견이나 감정을 물을 때", example:"How do you feel about the new policy?", example2:"How do you feel about moving abroad?", example3:"How do you feel about working overtime?", korean:"~에 대해 어떻게 생각해요? / 어떤 느낌이에요?" },
  { id:67, block:"67", expression:"I didn't get that", situation:"무언가를 이해하지 못했을 때", example:"I didn't get that. Could you repeat it?", example2:"I didn't get what you meant.", example3:"I didn't get the joke.", korean:"이해 못 했어요 / 못 들었어요" },
  { id:68, block:"68", expression:"I never thought", situation:"전혀 생각하지 못했던 일을 맞이했을 때", example:"I never thought I'd see you here.", example2:"I never thought this would happen.", example3:"I never thought it would be this difficult.", korean:"~할 줄은 꿈에도 몰랐어요" },
  { id:69, block:"69", expression:"As soon as", situation:"어떤 일이 일어나자마자 다른 일을 해야 할 때", example:"As soon as I finish work, I'll call you.", example2:"As soon as she arrives, let me know.", example3:"As soon as I wake up, I check my phone.", korean:"~하자마자 바로 ~할게요" },
  { id:70, block:"70", expression:"I have nothing to do with", situation:"어떤 일과 전혀 관련이 없다는 것을 말할 때", example:"I have nothing to do with this decision.", example2:"I have nothing to do with the problem.", example3:"I have nothing to do with that project.", korean:"저는 ~와 아무 관련이 없어요" },
  { id:71, block:"71", expression:"I might be able to", situation:"어떤 일을 할 수 있을지 가능성을 말할 때", example:"I might be able to help you if I stay late.", example2:"I might be able to come tomorrow.", example3:"I might be able to finish it by Friday.", korean:"~할 수 있을 것 같아요 (가능성)" },
  { id:72, block:"72", expression:"I'm good at", situation:"어떤 일을 잘한다고 말할 때", example:"I'm good at solving problems.", example2:"I'm good at cooking.", example3:"I'm good at multitasking.", korean:"저는 ~을 잘해요" },
  { id:73, block:"73", expression:"I'll make sure", situation:"어떤 일을 확실히 하겠다고 말할 때", example:"I'll make sure everything is ready.", example2:"I'll make sure to call you.", example3:"I'll make sure it doesn't happen again.", korean:"반드시 ~하겠습니다 / ~을 확실히 할게요" },
  { id:74, block:"74", expression:"I don't mind", situation:"특정 상황이나 행동에 신경 쓰지 않을 때", example:"I don't mind waiting.", example2:"I don't mind helping out.", example3:"I don't mind if you're late.", korean:"~해도 괜찮아요 / ~은 상관없어요" },
  { id:75, block:"75", expression:"Let me see if", situation:"어떤 일을 확인하거나 조사해 보겠다고 말할 때", example:"Let me see if I can check with the front desk.", example2:"Let me see if I'm free then.", example3:"Let me see if there's anything I can do.", korean:"~인지 확인해 볼게요" },
  { id:76, block:"76", expression:"I was hoping", situation:"어떤 기대나 희망을 나타낼 때", example:"I was hoping you could give me a ride.", example2:"I was hoping we could meet up.", example3:"I was hoping for better news.", korean:"~해 주셨으면 했는데요 / ~이길 바랐어요" },
  { id:77, block:"77", expression:"It's not about", situation:"어떤 것이 본질적인 주제나 이유가 아님을 강조할 때", example:"It's not about winning.", example2:"It's not about the money.", example3:"It's not about being perfect.", korean:"~의 문제가 아니에요 / ~이 중요한 게 아니에요" },
  { id:78, block:"78", expression:"I can't afford to", situation:"경제적, 시간적, 심리적으로 여유가 없을 때", example:"I can't afford to buy a new car right now.", example2:"I can't afford to miss this deadline.", example3:"I can't afford to make any more mistakes.", korean:"~할 여유가 없어요 / ~할 형편이 안 돼요" },
  { id:79, block:"79", expression:"What made you", situation:"어떤 일을 하게 된 동기를 물을 때", example:"What made you decide to move?", example2:"What made you choose this career?", example3:"What made you change your mind?", korean:"어떻게 ~하게 됐어요? / 왜 ~하게 됐어요?" },
  { id:80, block:"80", expression:"I can't think of", situation:"어떤 것을 생각해 내지 못할 때", example:"I can't think of a better idea.", example2:"I can't think of her name right now.", example3:"I can't think of a reason to say no.", korean:"~이 생각이 안 나요" },
  { id:81, block:"81", expression:"I have a way with", situation:"특정한 것을 잘 다룰 때", example:"I have a way with words.", example2:"I have a way with kids.", example3:"I have a way with difficult customers.", korean:"저는 ~을 잘 다뤄요 / ~에 재주가 있어요" },
  { id:82, block:"82", expression:"I could use a hand with", situation:"어떤 일을 하는 데 도움이 필요할 때", example:"I could use a hand with this project.", example2:"I could use a hand with the moving boxes.", example3:"I could use a hand with the presentation.", korean:"~하는 데 도움이 필요해요" },
  { id:83, block:"83", expression:"I'm all for", situation:"어떤 것에 전적으로 찬성할 때", example:"I'm all for trying new things.", example2:"I'm all for the new plan.", example3:"I'm all for taking a break.", korean:"저는 ~에 완전히 찬성해요 / ~을 적극 지지해요" },
  { id:84, block:"84", expression:"It never hurts to", situation:"어떤 행동이 해롭지 않음을 강조할 때", example:"It never hurts to ask.", example2:"It never hurts to double-check.", example3:"It never hurts to be prepared.", korean:"~해서 나쁠 건 없어요 / 한번 ~해 봐요" },
  { id:85, block:"85", expression:"I'm not big on", situation:"어떤 것에 큰 관심이 없을 때", example:"I'm not big on sports.", example2:"I'm not big on spicy food.", example3:"I'm not big on parties.", korean:"저는 ~을 별로 좋아하지 않아요" },
  { id:86, block:"86", expression:"It's not really my thing", situation:"내 취향이 아니라는 것을 나타낼 때", example:"Horror movies are not really my thing.", example2:"Camping is not really my thing.", example3:"Dancing is not really my thing.", korean:"그건 제 취향이 아니에요" },
  { id:87, block:"87", expression:"is second nature to me", situation:"어떤 활동을 하는 것이 자연스러울 때", example:"Teaching is second nature to me.", example2:"Cooking is second nature to me.", example3:"Multitasking is second nature to me.", korean:"~은 저한테 자연스러워요 / 식은 죽 먹기예요" },
  { id:88, block:"88", expression:"I'd go so far as to say", situation:"자신의 의견을 강하게 말할 때", example:"I'd go so far as to say it's the best movie of the year.", example2:"I'd go so far as to say it changed my life.", example3:"I'd go so far as to say it was a mistake.", korean:"심지어 ~라고까지 말하겠어요 (강한 주장)" },
  { id:89, block:"89", expression:"It's not unlike", situation:"두 대상이 비슷하다고 말할 때", example:"It's not unlike a puzzle.", example2:"It's not unlike what we did before.", example3:"It's not unlike learning a language.", korean:"~와 비슷해요 / ~이랑 다르지 않아요" },
  { id:90, block:"90", expression:"I tend to", situation:"어떤 경향이나 습관이 있을 때", example:"I tend to overthink things.", example2:"I tend to wake up early.", example3:"I tend to talk too fast when nervous.", korean:"저는 ~하는 경향이 있어요" },
  { id:91, block:"91", expression:"I'm prone to", situation:"어떤 행동을 하는 경향이 있을 때", example:"I'm prone to making mistakes when I'm tired.", example2:"I'm prone to overthinking.", example3:"I'm prone to catching colds in winter.", korean:"저는 ~하기 쉬운 편이에요 / ~하는 경향이 있어요" },
  { id:92, block:"92", expression:"I take pride in", situation:"자랑스럽게 생각하는 행동을 나타낼 때", example:"I take pride in my work.", example2:"I take pride in being punctual.", example3:"I take pride in everything I do.", korean:"저는 ~을 자랑스럽게 생각해요" },
  { id:93, block:"93", expression:"I wouldn't put it past", situation:"누군가 부정적인 행동을 할 가능성을 말할 때", example:"I wouldn't put it past him to lie.", example2:"I wouldn't put it past her to cancel.", example3:"I wouldn't put it past them to do that.", korean:"그 사람이 ~할 수도 있을 것 같아요 (부정적 행동 가능성)" },
  { id:94, block:"94", expression:"I'm hooked on", situation:"무언가에 푹 빠져 있을 때", example:"I'm hooked on this new TV show.", example2:"I'm hooked on running.", example3:"I'm hooked on this new game.", korean:"~에 완전히 빠져 있어요 / 푹 빠졌어요" },
  { id:95, block:"95", expression:"I'm on the fence about", situation:"어떤 선택을 두고 결정을 내리지 못할 때", example:"I'm on the fence about accepting the job offer.", example2:"I'm on the fence about moving abroad.", example3:"I'm on the fence about buying a new car.", korean:"~에 대해 아직 결정을 못 내렸어요 / 고민 중이에요" },
  { id:96, block:"96", expression:"It goes without saying that", situation:"너무 당연해서 말할 필요도 없을 때", example:"It goes without saying that we need to meet the deadline.", example2:"It goes without saying that honesty is important.", example3:"It goes without saying that you should try your best.", korean:"~은 말할 것도 없어요 / 당연한 말이지만 ~이에요" },
  { id:97, block:"97", expression:"I'm at a loss for", situation:"말문이 막히거나 어찌할 바를 모를 때", example:"I'm at a loss for words.", example2:"I'm at a loss for what to do.", example3:"I'm at a loss for ideas.", korean:"~을 모르겠어요 / ~이 떠오르지 않아요" },
  { id:98, block:"98", expression:"I beg to differ", situation:"의견이 다르다는 것을 말할 때", example:"I beg to differ with you on that.", example2:"I beg to differ — the data says otherwise.", example3:"I beg to differ about the timeline.", korean:"저는 다른 의견이에요 / 동의하기 어렵네요 (정중한 반박)" },
  { id:99, block:"99", expression:"It slipped my mind", situation:"해야 할 행동이 생각나지 않았을 때", example:"It slipped my mind to cancel.", example2:"It slipped my mind to call her.", example3:"It completely slipped my mind.", korean:"깜빡했어요 / 잊어버렸어요" },
  { id:100, block:"100", expression:"I'm in over my head", situation:"어떤 일을 감당하기에 벅찰 때", example:"I'm in over my head with this project.", example2:"I'm in over my head with all this work.", example3:"I feel like I'm in over my head.", korean:"감당이 안 돼요 / 너무 벅차요" },
];
];

const STORAGE_KEY = "soriblock-v1";
function loadS() { try { const r = localStorage.getItem(STORAGE_KEY); return r ? JSON.parse(r) : null; } catch { return null; } }
function saveS(s) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch {} }

function clean(str) { return str ? str.replace(/\*\*/g,"").replace(/\|/g,"").trim() : ""; }

export default function SoriblockApp() {
  const saved = loadS();
  const [mode, setMode] = useState("home"); // home | flash | quiz | result | stats
  const [subject, setSubject] = useState("all");
  const [studyCards, setStudyCards] = useState([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showEx, setShowEx] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [results, setResults] = useState(saved?.results || {});
  const [streak, setStreak] = useState(saved?.streak || 0);
  const [todayCount, setTodayCount] = useState(saved?.todayCount || 0);
  const [lastDate, setLastDate] = useState(saved?.lastDate || null);
  const [animDir, setAnimDir] = useState(null);
  const [toast, setToast] = useState(null);
  // Quiz
  const [quizCards, setQuizCards] = useState([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizChoices, setQuizChoices] = useState([]);
  const [quizSelected, setQuizSelected] = useState(null);
  const [quizResults, setQuizResults] = useState([]);
  const [quizMode, setQuizMode] = useState("en2ko"); // en2ko | ko2en
  const DAILY_GOAL = 10;

  useEffect(() => {
    const today = new Date().toDateString();
    if (lastDate && lastDate !== today) {
      const yd = new Date(); yd.setDate(yd.getDate()-1);
      if (new Date(lastDate).toDateString() !== yd.toDateString()) setStreak(0);
      setTodayCount(0);
    }
  }, []);

  useEffect(() => { saveS({ results, streak, todayCount, lastDate }); }, [results, streak, todayCount, lastDate]);

  const showToast = (msg, type="ok") => { setToast({msg,type}); setTimeout(()=>setToast(null),2200); };

  const speak = (text, lang="en-US") => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = lang; utt.rate = 0.85;
    const voices = window.speechSynthesis.getVoices();
    const v = voices.find(v=>v.lang.startsWith("en")&&v.localService)||voices.find(v=>v.lang.startsWith("en"));
    if (v) utt.voice = v;
    utt.onstart=()=>setSpeaking(true); utt.onend=()=>setSpeaking(false); utt.onerror=()=>setSpeaking(false);
    window.speechSynthesis.speak(utt);
  };

  const getDeck = () => CARDS; // all 54 cards

  const startFlash = (wrongOnly=false) => {
    let deck = wrongOnly ? CARDS.filter(c=>(results[c.id]?.wrong||0)>0) : getDeck();
    deck = [...deck].sort(()=>Math.random()-0.5);
    if (!deck.length) { showToast("복습할 카드가 없어요","err"); return; }
    setStudyCards(deck); setIdx(0); setFlipped(false); setShowEx(false); setMode("flash");
  };

  const handleAnswer = (correct) => {
    const card = studyCards[idx];
    const prev = results[card.id]||{correct:0,wrong:0};
    setResults(r=>({...r,[card.id]:{correct:prev.correct+(correct?1:0),wrong:prev.wrong+(correct?0:1)}}));
    const nc = todayCount+1; setTodayCount(nc); setLastDate(new Date().toDateString());
    if (nc===DAILY_GOAL) { setStreak(s=>s+1); showToast("🎉 오늘 목표 달성!"); }
    setAnimDir(correct?"right":"left");
    setTimeout(()=>{ setAnimDir(null); if(idx<studyCards.length-1){setIdx(i=>i+1);setFlipped(false);setShowEx(false);}else{showToast("✅ 완료!");setMode("home");} },320);
  };

  const makeChoices = (card, all) => {
    const wrong = all.filter(c=>c.id!==card.id).sort(()=>Math.random()-0.5).slice(0,3);
    return [...wrong, card].sort(()=>Math.random()-0.5);
  };

  const startQuiz = (mode="en2ko") => {
    const deck = [...getDeck()].sort(()=>Math.random()-0.5).slice(0,10);
    setQuizCards(deck); setQuizIdx(0); setQuizMode(mode);
    setQuizChoices(makeChoices(deck[0], CARDS));
    setQuizSelected(null); setQuizResults([]); setMode("quiz");
  };

  const handleQuiz = (choice) => {
    if (quizSelected!==null) return;
    setQuizSelected(choice.id);
    const correct = choice.id === quizCards[quizIdx].id;
    const card = quizCards[quizIdx];
    const prev = results[card.id]||{correct:0,wrong:0};
    setResults(r=>({...r,[card.id]:{correct:prev.correct+(correct?1:0),wrong:prev.wrong+(correct?0:1)}}));
    setQuizResults(prev=>[...prev,{card,correct,chosen:choice}]);
    setTimeout(()=>{
      if (quizIdx < quizCards.length-1) {
        const ni = quizIdx+1;
        setQuizIdx(ni); setQuizChoices(makeChoices(quizCards[ni],CARDS)); setQuizSelected(null);
      } else { setMode("result"); }
    }, 900);
  };

  const wrongCards = CARDS.filter(c=>(results[c.id]?.wrong||0)>0);
  const totalAns = Object.values(results).reduce((a,v)=>a+v.correct+v.wrong,0);
  const totalCor = Object.values(results).reduce((a,v)=>a+v.correct,0);
  const overallPct = totalAns>0?Math.round(totalCor/totalAns*100):0;
  const todayPct = Math.min(100,Math.round(todayCount/DAILY_GOAL*100));
  const currentCard = studyCards[idx];
  const quizCard = quizCards[quizIdx];

  const C = { bg:"#f4f4fb", card:"#fff", primary:"#5b5bd6", green:"#22c55e", greenDk:"#16a34a", red:"#ef4444", text:"#1e1e2e", sub:"#6b7280", border:"#e5e7eb", orange:"#f59e0b" };
  const pill = (a)=>({ padding:"7px 16px", borderRadius:20, fontSize:12, fontWeight:600, cursor:"pointer", border:"none", whiteSpace:"nowrap", background:a?C.primary:"#ededf8", color:a?"#fff":C.sub, transition:"all .18s" });
  const bigBtn = (color,text="#fff")=>({ width:"100%", padding:"15px", borderRadius:12, border:"none", background:color, color:text, fontSize:15, fontWeight:700, cursor:"pointer" });

  return (
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:"'Apple SD Gothic Neo','Malgun Gothic',sans-serif",maxWidth:480,margin:"0 auto",paddingBottom:80}}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:#c0c0e0;border-radius:2px}
        .fc{perspective:1000px}.fi{transition:transform .45s ease;transform-style:preserve-3d;position:relative}
        .fi.flip{transform:rotateY(180deg)}.ff{backface-visibility:hidden;-webkit-backface-visibility:hidden}.fb{transform:rotateY(180deg)}
        .sr{animation:sr .32s ease forwards}.sl{animation:sl .32s ease forwards}
        @keyframes sr{to{transform:translateX(110%) rotate(12deg);opacity:0}}
        @keyframes sl{to{transform:translateX(-110%) rotate(-12deg);opacity:0}}
        .nav-btn{flex:1;padding:10px 0 6px;background:transparent;border:none;cursor:pointer;font-size:10px;font-weight:600;display:flex;flex-direction:column;align-items:center;gap:3px;transition:color .15s;font-family:inherit}
        .choice-btn{width:100%;padding:14px 16px;border-radius:12px;border:2px solid #e5e7eb;background:#fff;text-align:left;font-size:14px;font-weight:600;cursor:pointer;transition:all .15s;font-family:inherit;color:#1e1e2e}
        .choice-btn:hover{border-color:#5b5bd6;background:#f0f0ff}
      `}</style>

      {toast && <div style={{position:"fixed",top:16,left:"50%",transform:"translateX(-50%)",zIndex:9999,background:toast.type==="err"?"#fef2f2":"#f0fdf4",border:`1px solid ${toast.type==="err"?"#fca5a5":"#86efac"}`,color:toast.type==="err"?"#dc2626":"#16a34a",padding:"10px 20px",borderRadius:10,fontSize:13,fontWeight:600,boxShadow:"0 4px 20px #0000001a",whiteSpace:"nowrap"}}>{toast.msg}</div>}

      {/* ── HOME ── */}
      {mode==="home" && (
        <>
          <div style={{background:C.primary,padding:"32px 24px 28px",color:"#fff"}}>
            <div style={{fontSize:12,opacity:.7,marginBottom:6}}>소리블록 영어 {streak>0?`🔥 ${streak}일 연속`:""}</div>
            <div style={{fontSize:26,fontWeight:800}}>오늘도 화이팅! 💪</div>
            <div style={{marginTop:4,fontSize:13,opacity:.75}}>주아쌤 소리블록 100 패턴 마스터</div>
            <div style={{marginTop:16,background:"rgba(255,255,255,.15)",borderRadius:14,padding:"16px 18px"}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div>
                  <div style={{fontSize:12,opacity:.75}}>오늘의 진행률</div>
                  <div style={{fontSize:30,fontWeight:800}}>{todayCount}<span style={{fontSize:16,fontWeight:400,opacity:.7}}> / {DAILY_GOAL}</span></div>
                  {todayCount>=DAILY_GOAL&&<div style={{fontSize:12,marginTop:2}}>🎉 오늘 목표 달성!</div>}
                </div>
                <div style={{width:58,height:58,borderRadius:"50%",background:`conic-gradient(#fff ${todayPct*3.6}deg,rgba(255,255,255,.2) 0)`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <div style={{width:44,height:44,borderRadius:"50%",background:C.primary,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:800}}>{todayPct}%</div>
                </div>
              </div>
            </div>
          </div>

          <div style={{padding:"20px 20px 0"}}>
            <div style={{display:"flex",gap:12,marginBottom:20}}>
              <div style={{flex:1,background:C.card,borderRadius:14,padding:"14px 16px",boxShadow:"0 2px 8px #0000000a"}}>
                <div style={{fontSize:11,color:C.sub,marginBottom:4}}>📚 전체 패턴</div>
                <div style={{fontSize:28,fontWeight:800,color:C.text}}>{CARDS.length}</div>
              </div>
              <div style={{flex:1,background:C.card,borderRadius:14,padding:"14px 16px",boxShadow:"0 2px 8px #0000000a"}}>
                <div style={{fontSize:11,color:C.sub,marginBottom:4}}>🎯 전체 정답률</div>
                <div style={{fontSize:28,fontWeight:800,color:overallPct>=70?C.green:overallPct>=50?C.orange:C.red}}>{overallPct}%</div>
              </div>
            </div>

            {/* Learning path info */}
            <div style={{background:"#fffbeb",border:"1px solid #fde68a",borderRadius:12,padding:"14px 16px",marginBottom:16,fontSize:13,color:"#92400e",lineHeight:1.6}}>
              💡 <strong>추천 학습 순서</strong><br/>
              1️⃣ 플래시카드로 표현 익히기 → 2️⃣ 퀴즈로 테스트 → 3️⃣ 오답 복습
            </div>

            {/* Flash mode */}
            <div style={{background:C.card,borderRadius:14,padding:"16px",marginBottom:12,boxShadow:"0 2px 8px #0000000a"}}>
              <div style={{fontWeight:800,fontSize:15,marginBottom:4}}>📖 플래시카드 모드</div>
              <div style={{fontSize:12,color:C.sub,marginBottom:12}}>표현 보기 → 발음 듣기 → 예문 확인</div>
              <button style={{...bigBtn(C.primary),marginBottom:8}} onClick={()=>startFlash(false)}>학습 시작 ({CARDS.length}개 전체)</button>
              {wrongCards.length>0&&<button style={{...bigBtn(C.red)}} onClick={()=>startFlash(true)}>✗ 오답 복습 ({wrongCards.length}개)</button>}
            </div>

            {/* Quiz mode */}
            <div style={{background:C.card,borderRadius:14,padding:"16px",marginBottom:12,boxShadow:"0 2px 8px #0000000a"}}>
              <div style={{fontWeight:800,fontSize:15,marginBottom:4}}>❓ 퀴즈 모드</div>
              <div style={{fontSize:12,color:C.sub,marginBottom:12}}>4지선다로 기억력 테스트 (10문제)</div>
              <div style={{display:"flex",gap:8}}>
                <button style={{...bigBtn("#7c3aed"),flex:1}} onClick={()=>startQuiz("en2ko")}>🇺🇸→🇰🇷 영→한</button>
                <button style={{...bigBtn("#0891b2"),flex:1}} onClick={()=>startQuiz("ko2en")}>🇰🇷→🇺🇸 한→영</button>
              </div>
            </div>

            {/* Recent */}
            <div style={{marginTop:4}}>
              <div style={{fontWeight:700,fontSize:14,marginBottom:12,color:C.text}}>최근 학습한 패턴</div>
              {CARDS.slice(0,5).map(c=>{
                const r=results[c.id]; const total=r?r.correct+r.wrong:0;
                const pct=total>0?Math.round(r.correct/total*100):null;
                return (
                  <div key={c.id} style={{background:C.card,borderRadius:12,padding:"13px 16px",marginBottom:8,display:"flex",justifyContent:"space-between",alignItems:"center",boxShadow:"0 1px 4px #0000000a"}}>
                    <div>
                      <div style={{fontWeight:700,fontSize:14}}>{c.expression}</div>
                      <div style={{fontSize:11,color:C.sub,marginTop:2}}>{c.korean}</div>
                    </div>
                    <span style={{fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:20,background:pct===null?"#ededf8":pct>=70?"#f0fdf4":"#fef2f2",color:pct===null?C.primary:pct>=70?C.greenDk:C.red}}>
                      {pct===null?"신규":`${pct}%`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* ── FLASHCARD ── */}
      {mode==="flash" && currentCard && (
        <div style={{minHeight:"100vh",background:C.bg,display:"flex",flexDirection:"column"}}>
          <div style={{background:C.primary,padding:"16px 20px 20px",color:"#fff"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
              <button onClick={()=>setMode("home")} style={{background:"rgba(255,255,255,.2)",border:"none",color:"#fff",padding:"6px 14px",borderRadius:20,fontSize:13,cursor:"pointer",fontWeight:600}}>← 나가기</button>
              <div style={{fontWeight:700,fontSize:15}}>#{currentCard.block} · {idx+1}/{studyCards.length}</div>
              <div style={{fontSize:11,opacity:.8}}>소리블록</div>
            </div>
            <div style={{height:6,background:"rgba(255,255,255,.25)",borderRadius:3,overflow:"hidden"}}>
              <div style={{height:"100%",background:"#fff",borderRadius:3,width:`${(idx/studyCards.length)*100}%`,transition:"width .4s"}}/>
            </div>
          </div>

          <div style={{flex:1,padding:"20px",display:"flex",flexDirection:"column",gap:14}}>
            <div className="fc" style={{width:"100%",cursor:"pointer"}} onClick={()=>!flipped&&setFlipped(true)}>
              <div className={`fi${flipped?" flip":""} ${animDir==="right"?"sr":animDir==="left"?"sl":""}`} style={{height:220,width:"100%"}}>
                {/* Front */}
                <div className="ff" style={{position:"absolute",inset:0,background:C.primary,borderRadius:16,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:28,boxShadow:"0 8px 30px #5b5bd640"}}>
                  <div style={{fontSize:10,color:"rgba(255,255,255,.6)",letterSpacing:".12em",textTransform:"uppercase",marginBottom:12}}>소리블록 #{currentCard.block}</div>
                  <div style={{fontSize:28,fontWeight:800,color:"#fff",textAlign:"center",lineHeight:1.3}}>{clean(currentCard.expression)}</div>
                  <button onClick={e=>{e.stopPropagation();speak(currentCard.expression);}} style={{marginTop:16,background:"rgba(255,255,255,.2)",border:"none",borderRadius:20,padding:"7px 18px",color:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"}}>
                    {speaking?"🔊 재생 중...":"🔊 발음 듣기"}
                  </button>
                  <div style={{marginTop:10,fontSize:12,color:"rgba(255,255,255,.4)"}}>카드를 탭해서 뜻 보기</div>
                </div>
                {/* Back */}
                <div className="ff fb" style={{position:"absolute",inset:0,background:"#fff",borderRadius:16,display:"flex",flexDirection:"column",padding:22,boxShadow:"0 8px 30px #0000001a",overflowY:"auto"}}>
                  <div style={{fontSize:11,color:C.green,fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",marginBottom:8}}>뜻 & 상황</div>
                  <div style={{fontSize:18,fontWeight:800,color:C.primary,marginBottom:4}}>{currentCard.korean}</div>
                  <div style={{fontSize:12,color:C.sub,marginBottom:12,lineHeight:1.5}}>{currentCard.situation}</div>
                  <div style={{fontSize:11,color:C.orange,fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",marginBottom:6}}>예문</div>
                  <div style={{fontSize:14,color:C.text,lineHeight:1.7}}>{currentCard.example}</div>
                  <button onClick={e=>{e.stopPropagation();speak(currentCard.example);}} style={{marginTop:8,background:"#f0fdf4",border:"1px solid #86efac",borderRadius:16,padding:"5px 14px",color:C.greenDk,fontSize:12,fontWeight:600,cursor:"pointer",alignSelf:"flex-start"}}>
                    🔊 예문 듣기
                  </button>
                </div>
              </div>
            </div>

            {/* Examples toggle */}
            {flipped && (
              <div>
                <button onClick={()=>setShowEx(e=>!e)} style={{background:"#ededf8",border:"none",padding:"8px 18px",borderRadius:20,fontSize:12,fontWeight:600,color:C.primary,cursor:"pointer",width:"100%"}}>
                  {showEx?"확장 예문 숨기기":"📝 확장 예문 보기"}
                </button>
                {showEx && (
                  <div style={{marginTop:10,background:"#fff",borderRadius:12,padding:"14px 16px",border:`1px solid ${C.border}`,fontSize:13,color:C.text,lineHeight:1.8}}>
                    <div>• {currentCard.example2}</div>
                    <div>• {currentCard.example3}</div>
                    <button onClick={()=>speak(`${currentCard.example2}. ${currentCard.example3}`)} style={{marginTop:8,background:"#ededf8",border:"none",borderRadius:16,padding:"5px 14px",color:C.primary,fontSize:12,fontWeight:600,cursor:"pointer"}}>🔊 전체 듣기</button>
                  </div>
                )}
              </div>
            )}

            {/* Answer buttons */}
            {flipped?(
              <div style={{display:"flex",gap:12}}>
                <button onClick={()=>handleAnswer(false)} style={{flex:1,padding:"15px 0",background:"#fef2f2",border:"2px solid #fca5a5",borderRadius:12,color:C.red,fontWeight:800,fontSize:15,cursor:"pointer"}}>✗ 몰라요</button>
                <button onClick={()=>handleAnswer(true)} style={{flex:1,padding:"15px 0",background:"#f0fdf4",border:"2px solid #86efac",borderRadius:12,color:C.greenDk,fontWeight:800,fontSize:15,cursor:"pointer"}}>✓ 알아요</button>
              </div>
            ):(
              <button onClick={()=>setFlipped(true)} style={{...bigBtn(C.primary),borderRadius:12}}>📖 뜻 보기</button>
            )}
          </div>
        </div>
      )}

      {/* ── QUIZ ── */}
      {mode==="quiz" && quizCard && (
        <div style={{minHeight:"100vh",background:C.bg,display:"flex",flexDirection:"column"}}>
          <div style={{background:quizMode==="en2ko"?"#7c3aed":"#0891b2",padding:"16px 20px 20px",color:"#fff"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
              <button onClick={()=>setMode("home")} style={{background:"rgba(255,255,255,.2)",border:"none",color:"#fff",padding:"6px 14px",borderRadius:20,fontSize:13,cursor:"pointer",fontWeight:600}}>← 나가기</button>
              <div style={{fontWeight:700,fontSize:15}}>{quizIdx+1} / {quizCards.length}</div>
              <div style={{fontSize:11,opacity:.8}}>{quizMode==="en2ko"?"영→한":"한→영"}</div>
            </div>
            <div style={{height:6,background:"rgba(255,255,255,.25)",borderRadius:3,overflow:"hidden"}}>
              <div style={{height:"100%",background:"#fff",borderRadius:3,width:`${(quizIdx/quizCards.length)*100}%`,transition:"width .4s"}}/>
            </div>
          </div>

          <div style={{flex:1,padding:"20px",display:"flex",flexDirection:"column",gap:14}}>
            {/* Question */}
            <div style={{background:quizMode==="en2ko"?"#7c3aed":"#0891b2",borderRadius:16,padding:"28px 24px",textAlign:"center",boxShadow:"0 8px 30px #0000002a"}}>
              <div style={{fontSize:11,color:"rgba(255,255,255,.6)",letterSpacing:".12em",textTransform:"uppercase",marginBottom:12}}>
                {quizMode==="en2ko"?"이 표현의 뜻은?":"이 뜻의 표현은?"}
              </div>
              <div style={{fontSize:22,fontWeight:800,color:"#fff",lineHeight:1.3}}>
                {quizMode==="en2ko"?quizCard.expression:quizCard.korean}
              </div>
              {quizMode==="en2ko"&&(
                <button onClick={()=>speak(quizCard.expression)} style={{marginTop:14,background:"rgba(255,255,255,.2)",border:"none",borderRadius:20,padding:"7px 18px",color:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"}}>
                  🔊 발음 듣기
                </button>
              )}
            </div>

            {/* Choices */}
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {quizChoices.map(choice=>{
                const isCorrect = choice.id===quizCard.id;
                const isSelected = quizSelected===choice.id;
                const isAnswered = quizSelected!==null;
                let bg="#fff", border=`2px solid ${C.border}`, color=C.text;
                if (isAnswered && isCorrect) { bg="#f0fdf4"; border="2px solid #86efac"; color=C.greenDk; }
                if (isAnswered && isSelected && !isCorrect) { bg="#fef2f2"; border="2px solid #fca5a5"; color=C.red; }
                return (
                  <button key={choice.id} className="choice-btn" onClick={()=>handleQuiz(choice)}
                    style={{background:bg,border,color,fontFamily:"inherit",padding:"14px 16px",borderRadius:12,textAlign:"left",fontSize:14,fontWeight:600,cursor:isAnswered?"default":"pointer",display:"flex",alignItems:"center",gap:10}}>
                    <span style={{width:24,height:24,borderRadius:"50%",background:isAnswered&&isCorrect?"#22c55e":isAnswered&&isSelected?"#ef4444":"#f3f4f6",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:"#fff",fontWeight:700,flexShrink:0}}>
                      {isAnswered&&isCorrect?"✓":isAnswered&&isSelected?"✗":""}
                    </span>
                    {quizMode==="en2ko"?choice.korean:choice.expression}
                  </button>
                );
              })}
            </div>

            {quizSelected!==null&&(
              <div style={{background:"#fff",borderRadius:12,padding:"14px 16px",border:`1px solid ${C.border}`,fontSize:13,color:C.sub,lineHeight:1.7}}>
                <div style={{fontWeight:700,color:C.text,marginBottom:4}}>💡 예문</div>
                <div>{quizCard.example}</div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── RESULT ── */}
      {mode==="result" && (
        <div style={{minHeight:"100vh",background:C.bg,padding:"32px 20px"}}>
          <div style={{textAlign:"center",marginBottom:28}}>
            <div style={{fontSize:48,marginBottom:12}}>{quizResults.filter(r=>r.correct).length>=8?"🏆":quizResults.filter(r=>r.correct).length>=6?"🎉":"💪"}</div>
            <div style={{fontSize:24,fontWeight:800,color:C.text}}>퀴즈 완료!</div>
            <div style={{fontSize:40,fontWeight:900,color:C.primary,marginTop:8}}>
              {quizResults.filter(r=>r.correct).length} <span style={{fontSize:20,color:C.sub}}>/ {quizResults.length}</span>
            </div>
            <div style={{fontSize:14,color:C.sub,marginTop:4}}>정답 {Math.round(quizResults.filter(r=>r.correct).length/quizResults.length*100)}%</div>
          </div>

          {quizResults.map((r,i)=>(
            <div key={i} style={{background:C.card,borderRadius:12,padding:"13px 16px",marginBottom:8,border:`1.5px solid ${r.correct?"#86efac":"#fca5a5"}`,boxShadow:"0 1px 4px #0000000a"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,fontSize:14,color:C.text}}>{r.card.expression}</div>
                  <div style={{fontSize:12,color:C.sub,marginTop:2}}>{r.card.korean}</div>
                </div>
                <span style={{fontSize:16}}>{r.correct?"✅":"❌"}</span>
              </div>
            </div>
          ))}

          <div style={{display:"flex",gap:10,marginTop:20}}>
            <button onClick={()=>startQuiz(quizMode)} style={{flex:1,...bigBtn(C.primary),borderRadius:12}}>🔄 다시 풀기</button>
            <button onClick={()=>setMode("home")} style={{flex:1,...bigBtn("#fff",C.primary),border:`2px solid ${C.primary}`,borderRadius:12}}>🏠 홈으로</button>
          </div>
        </div>
      )}

      {/* ── STATS ── */}
      {mode==="stats" && (
        <div style={{minHeight:"100vh",paddingBottom:80}}>
          <div style={{background:C.primary,padding:"28px 20px 24px",color:"#fff"}}>
            <div style={{fontSize:12,opacity:.7,marginBottom:6}}>학습 기록</div>
            <div style={{fontSize:22,fontWeight:800}}>내 통계 📊</div>
          </div>
          <div style={{padding:"20px"}}>
            <div style={{display:"flex",gap:12,marginBottom:20}}>
              <div style={{flex:1,background:C.card,borderRadius:14,padding:"16px",textAlign:"center",boxShadow:"0 2px 8px #0000000a"}}>
                <div style={{fontSize:11,color:C.sub}}>전체 정답률</div>
                <div style={{fontSize:30,fontWeight:800,color:C.primary,marginTop:4}}>{overallPct}%</div>
              </div>
              <div style={{flex:1,background:C.card,borderRadius:14,padding:"16px",textAlign:"center",boxShadow:"0 2px 8px #0000000a"}}>
                <div style={{fontSize:11,color:C.sub}}>연속 학습</div>
                <div style={{fontSize:30,fontWeight:800,color:C.orange,marginTop:4}}>🔥{streak}일</div>
              </div>
            </div>
            {CARDS.map(c=>{
              const r=results[c.id]; const total=r?r.correct+r.wrong:0;
              const pct=total>0?Math.round(r.correct/total*100):null;
              return (
                <div key={c.id} style={{background:C.card,borderRadius:12,padding:"12px 16px",marginBottom:8,boxShadow:"0 1px 4px #0000000a"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:pct!==null?6:0}}>
                    <div>
                      <div style={{fontWeight:700,fontSize:13}}>{c.expression}</div>
                      <div style={{fontSize:11,color:C.sub}}>{c.korean}</div>
                    </div>
                    <div style={{fontWeight:800,fontSize:16,color:pct===null?"#d1d5db":pct>=70?C.green:pct>=50?C.orange:C.red}}>
                      {pct===null?"—":`${pct}%`}
                    </div>
                  </div>
                  {pct!==null&&<div style={{height:4,background:"#f3f4f6",borderRadius:2,overflow:"hidden"}}><div style={{height:"100%",borderRadius:2,background:pct>=70?C.green:pct>=50?C.orange:C.red,width:`${pct}%`,transition:"width .5s"}}/></div>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* BOTTOM NAV */}
      {!["flash","quiz","result"].includes(mode) && (
        <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,background:"#fff",borderTop:`1px solid ${C.border}`,display:"flex",zIndex:100,paddingBottom:8}}>
          {[["home","🏠","홈"],["flash","📖","플래시카드"],["quiz","❓","퀴즈"],["stats","📊","통계"]].map(([id,icon,label])=>(
            <button key={id} className="nav-btn" onClick={()=>id==="flash"?startFlash():id==="quiz"?startQuiz():setMode(id)} style={{color:mode===id?C.primary:"#9ca3af"}}>
              <span style={{fontSize:20}}>{icon}</span>
              <span style={{fontSize:10,fontWeight:mode===id?700:500}}>{label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
