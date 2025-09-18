import TrailWrapper from "@/components/ui/image-trail-effect";

const PhotoTrail = () => {
  const siteImages = [
    "/lovable-uploads/0229c37c-3dd5-4a47-b21a-21ffb0c03f28.png",
    "/lovable-uploads/0e44b0e9-7327-453a-978b-f457f9ea6d67.png",
    "/lovable-uploads/23fafd04-9aa3-416e-9c2d-aaa039cce58f.png",
    "/lovable-uploads/24fcd359-b610-4871-8e6a-622366cb4256.png",
    "/lovable-uploads/263205e6-0b0f-4a54-b38f-9495e0b573d5.png",
    "/lovable-uploads/31293827-9b11-4180-8725-9d8bf3bea6a1.png",
    "/lovable-uploads/3583d74c-6901-497b-91ce-888c43cbcc22.png",
    "/lovable-uploads/42c80c9f-88eb-422a-a123-ea47cd4e8dc4.png",
    "/lovable-uploads/46eef445-8fb6-439a-9ff7-7c3a724111c3.png",
    "/lovable-uploads/59934c7a-2e16-4fcc-bda0-c3a1348521c2.png",
    "/lovable-uploads/5fc5a897-ab6a-4fb1-80e3-ce8bb9983aff.png",
    "/lovable-uploads/602bc6b8-fad9-47b4-a71a-4b38beacd14c.png",
    "/lovable-uploads/7042c74f-f707-4ee9-a48a-161e0749a322.png",
    "/lovable-uploads/78852fb4-4a25-45cc-afef-6a812de2b327.png",
    "/lovable-uploads/9dc926de-aef4-4222-8b2c-b36b7ab6e4f0.png",
    "/lovable-uploads/aa2f80c4-2998-4aa4-bc63-5df5fc287d53.png",
    "/lovable-uploads/b3d9ab84-90d3-4cc3-8fd5-f07ef9113286.png",
    "/lovable-uploads/b3fd14b9-9c33-4d53-8489-e3ecb3a21acd.png",
    "/lovable-uploads/cbaf6f78-adba-4b18-8e17-0b62e1d246cd.png",
    "/lovable-uploads/d3bf9264-00ed-4361-9aa1-df2dc55ffd1c.png",
    "/lovable-uploads/d89c2b19-a68d-4b52-af88-a0c98c0bb9f9.png",
    "/lovable-uploads/e320731f-a0c9-4259-bd7f-624689806a16.png",
    "/lovable-uploads/e361aa7a-8898-4f77-a67d-d9f29fb49e3e.png"
  ];

  return (
    <div className="min-h-screen w-screen overflow-hidden bg-background">
      <TrailWrapper
        images={siteImages}
        className="relative h-screen bg-gradient-to-br from-background to-muted/20"
      >
        <div className="absolute inset-0 grid place-items-center">
          <div className="text-center space-y-4">
            <h1 className="text-foreground text-4xl md:text-6xl font-bold tracking-tight">
              Photo Trail
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-md mx-auto">
              Move your cursor to create trails with our site photos ✨
            </p>
          </div>
        </div>
      </TrailWrapper>
    </div>
  );
};

export default PhotoTrail;