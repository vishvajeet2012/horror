import React from 'react';
import { Composition } from 'remotion';
import './lib/fonts';
import { Part1 } from './s1p1/Part1';
import { Part2 } from './s1p2/Part2';
import { Part3 } from './s1p3/Part3';
import { Part4 } from './s1p4/Part4';
import { Part5 } from './s1p5/Part5';
import { P5_WITH_PC_FRAMES, Part5WithPostCredit } from './s1p5/WithPostCredit';
import { PC_REEL_SECONDS, PostCreditReel } from './s1p5/PostCreditReel';
import { S2Part1 } from './s2p1/Part1';
import { S2Part2 } from './s2p2/Part2';
import { S2Part3 } from './s2p3/Part3';
import { S2Part4 } from './s2p4/Part4';
import { S2Part5 } from './s2p5/Part5';
import { ArtStyles } from './lab/ArtStyles';
import { ComedyCovers } from './lab/ComedyCovers';
import { Comedy1 } from './c1/Comedy';
import c1 from './generated/C1.json';
import { C1Sheet } from './lab/C1Sheet';
import { S3Thumb1, S3Thumb2, S3Thumb3, S3Thumb4, S3Thumb5 } from './lab/Thumbs';
import { StoryCovers } from './lab/StoryCovers';
import { S3Part1 } from './s3p1/Part1';
import { S3Part2 } from './s3p2/Part2';
import { S3Part3 } from './s3p3/Part3';
import { S3Part4 } from './s3p4/Part4';
import { S3Part5 } from './s3p5/Part5';
import { S4Part1 } from './s4p1/Part1';
import { S4Cover1 } from './s4p1/Cover';
import { S4Part2 } from './s4p2/Part2';
import { S4Cover2 } from './s4p2/Cover';
import { S4Part3 } from './s4p3/Part3';
import { S4Cover3 } from './s4p3/Cover';
import { S4Part4 } from './s4p4/Part4';
import { S4Cover4 } from './s4p4/Cover';
import { S4Part5 } from './s4p5/Part5';
import { S4Cover5 } from './s4p5/Cover';
import s1p1 from './generated/S1P1.json';
import s1p2 from './generated/S1P2.json';
import s1p3 from './generated/S1P3.json';
import s1p4 from './generated/S1P4.json';
import s1p5 from './generated/S1P5.json';
import s1p6 from './generated/S1P6.json';
import s7t3 from './generated/S7T3.json';
import { S7Covers345 } from './s7covers/Covers';
import s7p3 from './generated/S7P3.json';
import s7p4 from './generated/S7P4.json';
import s7p5 from './generated/S7P5.json';
import s7p6 from './generated/S7P6.json';
import s7p7 from './generated/S7P7.json';
import { S7Part5 } from './s7p5/Part5';
import { S7Part5Anim } from './s7p5/Part5Anim';
import { S7Part6Anim } from './s7p6/Part6Anim';
import { S7Part7Anim } from './s7p7/Part7Anim';
import s8p1 from './generated/S8P1.json';
import s8p2 from './generated/S8P2.json';
import s8p3 from './generated/S8P3.json';
import s8p4 from './generated/S8P4.json';
import s8p5 from './generated/S8P5.json';
import s9p1 from './generated/S9P1.json';
import s11p1 from './generated/S11P1.json';
import s10p1 from './generated/S10P1.json';
import { S8Part1 } from './s8p1/Part1';
import { S8Part2 } from './s8p2/Part2';
import { S8Part3 } from './s8p3/Part3';
import { S8Part4 } from './s8p4/Part4';
import { S8Part5 } from './s8p5/Part5';
import { S9Part1 } from './s9p1/Part1';
import { S11Part1 } from './s11p1/Part1';
import { S10Part1 } from './s10p1/Part1';
import rs1 from './generated/RS1.json';
import { RealSurvivalVideo1, RS1_TOTAL_FRAMES } from './rs1/Video1';
import { RS1Thumb } from './rs1/Thumb';
import rp1 from './generated/RP1.json';
import { RealPlacesVideo1, RP1_TOTAL_FRAMES } from './rp1/Video1';
import { RP1Thumb } from './rp1/Thumb';
import rp2 from './generated/RP2.json';
import { RealPlacesVideo2, RP2_TOTAL_FRAMES } from './rp2/Video2';
import { RP2Thumb } from './rp2/Thumb';
import { S7Part4 } from './s7p4/Part4';
import { S7Part4Anim } from './s7p4/Part4Anim';
import { S7Part3 } from './s7p3/Part3';
import { S7Trailer3 } from './s7t3/Trailer';
import { Part6 as S1Part6 } from './s1p6/Part6';
import s2p1 from './generated/S2P1.json';
import s2p2 from './generated/S2P2.json';
import s2p3 from './generated/S2P3.json';
import s2p4 from './generated/S2P4.json';
import s2p5 from './generated/S2P5.json';
import s3p1 from './generated/S3P1.json';
import s3p2 from './generated/S3P2.json';
import s3p3 from './generated/S3P3.json';
import s3p4 from './generated/S3P4.json';
import s3p5 from './generated/S3P5.json';
import s4p1 from './generated/S4P1.json';
import s4p2 from './generated/S4P2.json';
import s4p3 from './generated/S4P3.json';
import s4p4 from './generated/S4P4.json';
import s4p5 from './generated/S4P5.json';
import igs1 from './generated/IGS1.json';
import { S1StoryTeaser } from './ig/S1StoryTeaser';
import igs1t from './generated/IGS1T.json';
import { S1ThankYou } from './ig/S1ThankYou';
import igs4 from './generated/IGS4.json';
import { S4StoryPromo } from './ig/S4StoryPromo';
import igs5yt from './generated/IGS5YT.json';
import { S5YouTubeStory } from './ig/S5YouTubeStory';
import { S5Part1 } from './s5p1/Part1';
import { S5Cover1 } from './s5p1/Cover';
import s5p1 from './generated/S5P1.json';
import { S5Part2 } from './s5p2/Part2';
import { S5Cover2 } from './s5p2/Cover';
import s5p2 from './generated/S5P2.json';
import { S5Part3 } from './s5p3/Part3';
import { S5Cover3 } from './s5p3/Cover';
import s5p3 from './generated/S5P3.json';
import { S5Part4 } from './s5p4/Part4';
import { S5Cover4 } from './s5p4/Cover';
import s5p4 from './generated/S5P4.json';
import { S5Part5 } from './s5p5/Part5';
import { S5Cover5 } from './s5p5/Cover';
import s5p5 from './generated/S5P5.json';
import { S5Trailer } from './ig/S5Trailer';
import { FOLLOW_STORY_SECONDS, S1FollowStory } from './ig/S1FollowStory';
import igs5 from './generated/IGS5.json';
import { S6Trailer } from './ig/S6Trailer';
import igs6 from './generated/IGS6.json';
import { S6P2Story, S6P2_STORY_SECONDS } from './ig/S6P2Story';
import { S6Part1 } from './s6p1/Part1';
import s6p1 from './generated/S6P1.json';
import { S6Part2 } from './s6p2/Part2';
import s6p2 from './generated/S6P2.json';
import { S6Part3 } from './s6p3/Part3';
import s6p3 from './generated/S6P3.json';
import { S6Part4 } from './s6p4/Part4';
import s6p4 from './generated/S6P4.json';
import { S6Part5 } from './s6p5/Part5';
import s6p5 from './generated/S6P5.json';
import { S6Part6 } from './s6p6/Part6';
import s6p6 from './generated/S6P6.json';
import { S7Part1 } from './s7p1/Part1';
import { S7Cover1 } from './s7p1/Cover';
import { S7Story1 } from './s7p1/StoryPromo';
import { S7Cover2 } from './s7p2/Cover';
import { S7Story2 } from './s7p2/StoryPromo';
import { S5Story2 } from './s5p2/StoryPromo';
import { PromoTwoReels } from './promo/TwoReels';
import { S6Cover, S6Story } from './promo/S6Covers';
import { S9Cover, S9Story } from './promo/S9Covers';
import s7p1 from './generated/S7P1.json';
import { S7Part2 } from './s7p2/Part2';
import s7p2 from './generated/S7P2.json';
import { YT } from './lib/yt';
import { YtPart1 } from './yt/s1p1/Part1';
import { YtPart2 } from './yt/s1p2/Part2';
import { YtPart3 } from './yt/s1p3/Part3';
import { YtPart4 } from './yt/s1p4/Part4';
import { YtPart5 } from './yt/s1p5/Part5';
import { TRAILER_FPS, TRAILER_FRAMES, YtS1Trailer } from './yt/s1-trailer/Trailer';
import { YtS4Part1 } from './yt/s4p1/Part1';
import { YtS4Part2 } from './yt/s4p2/Part2';
import { YtS4Part3 } from './yt/s4p3/Part3';
import { YtS4Part4 } from './yt/s4p4/Part4';
import { YtS4Part5 } from './yt/s4p5/Part5';
import { TRAILER4_FPS, TRAILER4_FRAMES, YtS4Trailer } from './yt/s4-trailer/Trailer';
import { YtS5Trailer } from './yt/s5-trailer/Trailer';
import { YtS5Thumb } from './yt/s5-trailer/Thumb';
import { FULL_CH2_FRAMES, FULL_FPS, FULL_FRAMES, YtS1Full } from './yt/s1-full/Full';
import { S5FULL_FPS, S5FULL_FRAMES, YtS5Full } from './yt/s5-full/Full';
import { S2FULL_FPS, S2FULL_FRAMES, YtS2Full } from './yt/s2-full/Full';
import { YtS6Full, S6FULL_FPS, S6FULL_FRAMES } from './yt/s6-full/Full';
import { YtS6FullThumb } from './yt/s6-full/Thumb';
import { S8FULL_FPS, S8FULL_FRAMES, YtS8Full } from './yt/s8-full/Full';
import { YtS8FullThumb } from './yt/s8-full/Thumb';
import { YtS6Part1 } from './yt/s6p1/Part1';
import { YtS6Part2 } from './yt/s6p2/Part2';
import { YtS6Part3 } from './yt/s6p3/Part3';
import { YtS6Part4 } from './yt/s6p4/Part4';
import { YtS6Part5 } from './yt/s6p5/Part5';
import { YtS6Part6 } from './yt/s6p6/Part6';
import { YtS2FullThumb } from './yt/s2-full/Thumb';
import { PostCredit, POSTCREDIT_SECONDS } from './yt/s1-full/PostCredit';
import { YtS1FullThumb } from './yt/s1-full/Thumb';
import { ChannelIntro, INTRO_SECONDS } from './yt/ChannelIntro';
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="S1P1" component={Part1} width={1080} height={1920} fps={s1p1.fps} durationInFrames={s1p1.durationInFrames} />
    <Composition id="S1P2" component={Part2} width={1080} height={1920} fps={s1p2.fps} durationInFrames={s1p2.durationInFrames} />
    <Composition id="S1P3" component={Part3} width={1080} height={1920} fps={s1p3.fps} durationInFrames={s1p3.durationInFrames} />
    <Composition id="S1P4" component={Part4} width={1080} height={1920} fps={s1p4.fps} durationInFrames={s1p4.durationInFrames} />
    <Composition id="S1P5" component={Part5} width={1080} height={1920} fps={s1p5.fps} durationInFrames={s1p5.durationInFrames} />
    <Composition id="S7P3" component={S7Part3} width={1080} height={1920} fps={s7p3.fps} durationInFrames={s7p3.durationInFrames} />
    <Composition id="S7P4" component={S7Part4} width={1080} height={1920} fps={s7p4.fps} durationInFrames={s7p4.durationInFrames} />
    <Composition id="S7P4Anim" component={S7Part4Anim} width={1080} height={1920} fps={s7p4.fps} durationInFrames={s7p4.durationInFrames} />
    <Composition id="S7P5" component={S7Part5} width={1080} height={1920} fps={s7p5.fps} durationInFrames={s7p5.durationInFrames} />
    <Composition id="S7P5Anim" component={S7Part5Anim} width={1080} height={1920} fps={s7p5.fps} durationInFrames={s7p5.durationInFrames} />
    <Composition id="S7P6Anim" component={S7Part6Anim} width={1080} height={1920} fps={s7p6.fps} durationInFrames={s7p6.durationInFrames} />
    <Composition id="S7P7Anim" component={S7Part7Anim} width={1080} height={1920} fps={s7p7.fps} durationInFrames={s7p7.durationInFrames} />
    <Composition id="S8P1" component={S8Part1} width={1080} height={1920} fps={s8p1.fps} durationInFrames={s8p1.durationInFrames} />
    <Composition id="S8P2" component={S8Part2} width={1080} height={1920} fps={s8p2.fps} durationInFrames={s8p2.durationInFrames} />
    <Composition id="S8P3" component={S8Part3} width={1080} height={1920} fps={s8p3.fps} durationInFrames={s8p3.durationInFrames} />
    <Composition id="S8P4" component={S8Part4} width={1080} height={1920} fps={s8p4.fps} durationInFrames={s8p4.durationInFrames} />
    <Composition id="S8P5" component={S8Part5} width={1080} height={1920} fps={s8p5.fps} durationInFrames={s8p5.durationInFrames} />
    <Composition id="S9P1" component={S9Part1} width={1080} height={1920} fps={s9p1.fps} durationInFrames={s9p1.durationInFrames} />
    <Composition id="S11P1" component={S11Part1} width={1080} height={1920} fps={s11p1.fps} durationInFrames={s11p1.durationInFrames} />
    <Composition id="S10P1" component={S10Part1} width={1080} height={1920} fps={s10p1.fps} durationInFrames={s10p1.durationInFrames} />
    <Composition id="RS1" component={RealSurvivalVideo1} width={YT.width} height={YT.height} fps={rs1.fps} durationInFrames={RS1_TOTAL_FRAMES} />
    <Composition id="RS1Thumb" component={RS1Thumb} width={YT.width} height={YT.height} fps={30} durationInFrames={1} />
    <Composition id="S7Covers345" component={S7Covers345} width={1080} height={1920} fps={30} durationInFrames={3} />
    <Composition id="S7T3" component={S7Trailer3} width={1080} height={1920} fps={s7t3.fps} durationInFrames={s7t3.durationInFrames} />
    <Composition id="S1P6" component={S1Part6} width={1080} height={1920} fps={s1p6.fps} durationInFrames={s1p6.durationInFrames} />
    <Composition id="S1P5PC" component={Part5WithPostCredit} width={1080} height={1920} fps={s1p5.fps} durationInFrames={P5_WITH_PC_FRAMES} />
    <Composition id="S1PCReel" component={PostCreditReel} width={1080} height={1920} fps={30} durationInFrames={Math.round(PC_REEL_SECONDS * 30)} />
    <Composition id="S2P1" component={S2Part1} width={1080} height={1920} fps={s2p1.fps} durationInFrames={s2p1.durationInFrames} />
    <Composition id="S2P2" component={S2Part2} width={1080} height={1920} fps={s2p2.fps} durationInFrames={s2p2.durationInFrames} />
    <Composition id="S2P3" component={S2Part3} width={1080} height={1920} fps={s2p3.fps} durationInFrames={s2p3.durationInFrames} />
    <Composition id="S2P4" component={S2Part4} width={1080} height={1920} fps={s2p4.fps} durationInFrames={s2p4.durationInFrames} />
    <Composition id="S3P1" component={S3Part1} width={1080} height={1920} fps={s3p1.fps} durationInFrames={s3p1.durationInFrames} />
    <Composition id="S3P2" component={S3Part2} width={1080} height={1920} fps={s3p2.fps} durationInFrames={s3p2.durationInFrames} />
    <Composition id="S3P3" component={S3Part3} width={1080} height={1920} fps={s3p3.fps} durationInFrames={s3p3.durationInFrames} />
    <Composition id="S3P4" component={S3Part4} width={1080} height={1920} fps={s3p4.fps} durationInFrames={s3p4.durationInFrames} />
    <Composition id="S3P5" component={S3Part5} width={1080} height={1920} fps={s3p5.fps} durationInFrames={s3p5.durationInFrames} />
    <Composition id="ArtStyles" component={ArtStyles} width={1080} height={1920} fps={30} durationInFrames={5} />
    <Composition id="C1" component={Comedy1} width={1080} height={1920} fps={c1.fps} durationInFrames={c1.durationInFrames} />
    <Composition id="C1Sheet" component={C1Sheet} width={1080} height={1920} fps={30} durationInFrames={c1.durationInFrames} />
    <Composition id="ComedyCovers" component={ComedyCovers} width={1080} height={1920} fps={1} durationInFrames={4} />
    <Composition id="StoryCovers" component={StoryCovers} width={1080} height={1920} fps={1} durationInFrames={10} />
    <Composition id="S3Thumb1" component={S3Thumb1} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S3Thumb2" component={S3Thumb2} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S3Thumb3" component={S3Thumb3} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S3Thumb4" component={S3Thumb4} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S3Thumb5" component={S3Thumb5} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S2P5" component={S2Part5} width={1080} height={1920} fps={s2p5.fps} durationInFrames={s2p5.durationInFrames} />
    <Composition id="S4P1" component={S4Part1} width={1080} height={1920} fps={s4p1.fps} durationInFrames={s4p1.durationInFrames} />
    <Composition id="S4Cover1" component={S4Cover1} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S4P2" component={S4Part2} width={1080} height={1920} fps={s4p2.fps} durationInFrames={s4p2.durationInFrames} />
    <Composition id="S4Cover2" component={S4Cover2} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S4P3" component={S4Part3} width={1080} height={1920} fps={s4p3.fps} durationInFrames={s4p3.durationInFrames} />
    <Composition id="S4Cover3" component={S4Cover3} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S4P4" component={S4Part4} width={1080} height={1920} fps={s4p4.fps} durationInFrames={s4p4.durationInFrames} />
    <Composition id="S4Cover4" component={S4Cover4} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S4P5" component={S4Part5} width={1080} height={1920} fps={s4p5.fps} durationInFrames={s4p5.durationInFrames} />
    <Composition id="S4Cover5" component={S4Cover5} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="IGS1" component={S1StoryTeaser} width={1080} height={1920} fps={igs1.fps} durationInFrames={igs1.durationInFrames} />
    <Composition id="IGS1T" component={S1ThankYou} width={1080} height={1920} fps={igs1t.fps} durationInFrames={igs1t.durationInFrames} />
    <Composition id="IGS4" component={S4StoryPromo} width={1080} height={1920} fps={igs4.fps} durationInFrames={igs4.durationInFrames} />
    <Composition id="S5P1" component={S5Part1} width={1080} height={1920} fps={s5p1.fps} durationInFrames={s5p1.durationInFrames} />
    <Composition id="S5Cover1" component={S5Cover1} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S5P2" component={S5Part2} width={1080} height={1920} fps={s5p2.fps} durationInFrames={s5p2.durationInFrames} />
    <Composition id="S5Cover2" component={S5Cover2} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S5P3" component={S5Part3} width={1080} height={1920} fps={s5p3.fps} durationInFrames={s5p3.durationInFrames} />
    <Composition id="S5Cover3" component={S5Cover3} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S5P4" component={S5Part4} width={1080} height={1920} fps={s5p4.fps} durationInFrames={s5p4.durationInFrames} />
    <Composition id="S5Cover4" component={S5Cover4} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S5P5" component={S5Part5} width={1080} height={1920} fps={s5p5.fps} durationInFrames={s5p5.durationInFrames} />
    <Composition id="S5Cover5" component={S5Cover5} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="IGS5" component={S5Trailer} width={1080} height={1920} fps={igs5.fps} durationInFrames={igs5.durationInFrames} defaultProps={{ song: true }} />
    <Composition id="IGS1F" component={S1FollowStory} width={1080} height={1920} fps={30} durationInFrames={Math.round(FOLLOW_STORY_SECONDS * 30)} defaultProps={{ song: true }} />
    <Composition id="IGS1FClean" component={S1FollowStory} width={1080} height={1920} fps={30} durationInFrames={Math.round(FOLLOW_STORY_SECONDS * 30)} defaultProps={{ song: false }} />
    <Composition id="IGS5Clean" component={S5Trailer} width={1080} height={1920} fps={igs5.fps} durationInFrames={igs5.durationInFrames} defaultProps={{ song: false }} />
    <Composition id="IGS6" component={S6Trailer} width={1080} height={1920} fps={igs6.fps} durationInFrames={igs6.durationInFrames} defaultProps={{ song: true }} />
    <Composition id="IGS6P2" component={S6P2Story} width={1080} height={1920} fps={30} durationInFrames={Math.round(S6P2_STORY_SECONDS * 30)} />
    <Composition id="IGS5YT" component={S5YouTubeStory} width={1080} height={1920} fps={igs5yt.fps} durationInFrames={igs5yt.durationInFrames} />
    <Composition id="S6P1" component={S6Part1} width={1080} height={1920} fps={s6p1.fps} durationInFrames={s6p1.durationInFrames} />
    <Composition id="S6P2" component={S6Part2} width={1080} height={1920} fps={s6p2.fps} durationInFrames={s6p2.durationInFrames} />
    <Composition id="S6P3" component={S6Part3} width={1080} height={1920} fps={s6p3.fps} durationInFrames={s6p3.durationInFrames} />
    <Composition id="S6P4" component={S6Part4} width={1080} height={1920} fps={s6p4.fps} durationInFrames={s6p4.durationInFrames} />
    <Composition id="S6P5" component={S6Part5} width={1080} height={1920} fps={s6p5.fps} durationInFrames={s6p5.durationInFrames} />
    <Composition id="S6P6" component={S6Part6} width={1080} height={1920} fps={s6p6.fps} durationInFrames={s6p6.durationInFrames} />
    <Composition id="S7P1" component={S7Part1} width={1080} height={1920} fps={s7p1.fps} durationInFrames={s7p1.durationInFrames} />
    <Composition id="S7Cover1" component={S7Cover1} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S7Story1" component={S7Story1} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S7Cover2" component={S7Cover2} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{ v: 'soot' as const }} />
    <Composition id="S7Story2" component={S7Story2} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S5Story2" component={S5Story2} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="PromoTwoReels" component={PromoTwoReels} width={1080} height={1920} fps={30} durationInFrames={1} />
    <Composition id="S6Cover" component={S6Cover} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{ part: 1 as 1 | 2 | 3 | 4 | 5 | 6 }} />
    <Composition id="S6Story" component={S6Story} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{ part: 1 as 1 | 2 | 3 | 4 | 5 | 6 }} />
    <Composition id="S9Cover" component={S9Cover} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{ part: 1 as const }} />
    <Composition id="S9Story" component={S9Story} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{ part: 1 as const }} />
    <Composition id="S7P2" component={S7Part2} width={1080} height={1920} fps={s7p2.fps} durationInFrames={s7p2.durationInFrames} />
    <Composition id="IGS6Clean" component={S6Trailer} width={1080} height={1920} fps={igs6.fps} durationInFrames={igs6.durationInFrames} defaultProps={{ song: false }} />
    {/* YouTube (16:9) */}
    <Composition id="YTS1P1" component={YtPart1} width={YT.width} height={YT.height} fps={s1p1.fps} durationInFrames={s1p1.durationInFrames} />
    <Composition id="YTS1P2" component={YtPart2} width={YT.width} height={YT.height} fps={s1p2.fps} durationInFrames={s1p2.durationInFrames} />
    <Composition id="YTS1P3" component={YtPart3} width={YT.width} height={YT.height} fps={s1p3.fps} durationInFrames={s1p3.durationInFrames} />
    <Composition id="YTS1P4" component={YtPart4} width={YT.width} height={YT.height} fps={s1p4.fps} durationInFrames={s1p4.durationInFrames} />
    <Composition id="YTS1P5" component={YtPart5} width={YT.width} height={YT.height} fps={s1p5.fps} durationInFrames={s1p5.durationInFrames} />
    <Composition id="YTS1T" component={YtS1Trailer} width={YT.width} height={YT.height} fps={TRAILER_FPS} durationInFrames={TRAILER_FRAMES} />
    <Composition id="YTS4P1" component={YtS4Part1} width={YT.width} height={YT.height} fps={s4p1.fps} durationInFrames={s4p1.durationInFrames} />
    <Composition id="YTS4P2" component={YtS4Part2} width={YT.width} height={YT.height} fps={s4p2.fps} durationInFrames={s4p2.durationInFrames} />
    <Composition id="YTS4P3" component={YtS4Part3} width={YT.width} height={YT.height} fps={s4p3.fps} durationInFrames={s4p3.durationInFrames} />
    <Composition id="YTS4P4" component={YtS4Part4} width={YT.width} height={YT.height} fps={s4p4.fps} durationInFrames={s4p4.durationInFrames} />
    <Composition id="YTS4P5" component={YtS4Part5} width={YT.width} height={YT.height} fps={s4p5.fps} durationInFrames={s4p5.durationInFrames} />
    <Composition id="YTS4T" component={YtS4Trailer} width={YT.width} height={YT.height} fps={TRAILER4_FPS} durationInFrames={TRAILER4_FRAMES} />
    <Composition id="YTS5T" component={YtS5Trailer} width={YT.width} height={YT.height} fps={igs5.fps} durationInFrames={igs5.durationInFrames} />
    <Composition id="YTS5TSong" component={YtS5Trailer} width={YT.width} height={YT.height} fps={igs5.fps} durationInFrames={igs5.durationInFrames} defaultProps={{ song: true }} />
    <Composition id="YTS5Thumb" component={YtS5Thumb} width={YT.width} height={YT.height} fps={30} durationInFrames={1} />
    <Composition id="YTS1Full" component={YtS1Full} width={YT.width} height={YT.height} fps={FULL_FPS} durationInFrames={FULL_FRAMES} />
    <Composition id="YTS1FullCh2" component={YtS1Full} width={YT.width} height={YT.height} fps={FULL_FPS} durationInFrames={FULL_CH2_FRAMES} defaultProps={{ chapter2: true }} />
    <Composition id="YTS5Full" component={YtS5Full} width={YT.width} height={YT.height} fps={S5FULL_FPS} durationInFrames={S5FULL_FRAMES} />
    <Composition id="YTS6P1" component={YtS6Part1} width={YT.width} height={YT.height} fps={s6p1.fps} durationInFrames={s6p1.durationInFrames} />
    <Composition id="YTS6P2" component={YtS6Part2} width={YT.width} height={YT.height} fps={s6p2.fps} durationInFrames={s6p2.durationInFrames} />
    <Composition id="YTS6P3" component={YtS6Part3} width={YT.width} height={YT.height} fps={s6p3.fps} durationInFrames={s6p3.durationInFrames} />
    <Composition id="YTS6P4" component={YtS6Part4} width={YT.width} height={YT.height} fps={s6p4.fps} durationInFrames={s6p4.durationInFrames} />
    <Composition id="YTS6P5" component={YtS6Part5} width={YT.width} height={YT.height} fps={s6p5.fps} durationInFrames={s6p5.durationInFrames} />
    <Composition id="YTS6P6" component={YtS6Part6} width={YT.width} height={YT.height} fps={s6p6.fps} durationInFrames={s6p6.durationInFrames} />
    <Composition id="YTS6Full" component={YtS6Full} width={YT.width} height={YT.height} fps={S6FULL_FPS} durationInFrames={S6FULL_FRAMES} />
    <Composition id="YTS6FullThumb" component={YtS6FullThumb} width={YT.width} height={YT.height} fps={30} durationInFrames={1} />
    <Composition id="YTS8Full" component={YtS8Full} width={YT.width} height={YT.height} fps={S8FULL_FPS} durationInFrames={S8FULL_FRAMES} />
    <Composition id="YTS8FullThumb" component={YtS8FullThumb} width={YT.width} height={YT.height} fps={30} durationInFrames={1} />
    <Composition id="YTS2Full" component={YtS2Full} width={YT.width} height={YT.height} fps={S2FULL_FPS} durationInFrames={S2FULL_FRAMES} />
    <Composition id="YTS2FullThumb" component={YtS2FullThumb} width={YT.width} height={YT.height} fps={30} durationInFrames={1} />
    <Composition id="YTS1FullThumb" component={YtS1FullThumb} width={YT.width} height={YT.height} fps={30} durationInFrames={1} />
    <Composition id="YTS1PC" component={PostCredit} width={YT.width} height={YT.height} fps={30} durationInFrames={Math.round(POSTCREDIT_SECONDS * 30)} />
    <Composition id="YTIntro" component={ChannelIntro} width={YT.width} height={YT.height} fps={30} durationInFrames={INTRO_SECONDS * 30} />
    <Composition id="RP1" component={RealPlacesVideo1} width={YT.width} height={YT.height} fps={rp1.fps} durationInFrames={RP1_TOTAL_FRAMES} />
    <Composition id="RP1Thumb" component={RP1Thumb} width={YT.width} height={YT.height} fps={30} durationInFrames={1} />
    <Composition id="RP2" component={RealPlacesVideo2} width={YT.width} height={YT.height} fps={rp2.fps} durationInFrames={RP2_TOTAL_FRAMES} />
    <Composition id="RP2Thumb" component={RP2Thumb} width={YT.width} height={YT.height} fps={30} durationInFrames={1} />
  </>
);
