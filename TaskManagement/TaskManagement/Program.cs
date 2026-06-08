using Microsoft.EntityFrameworkCore;
using TaskManagement.Data;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact",
        policy =>
        {
            policy
            .AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod();
        });
});

// Add services to the container.

builder.Services.AddControllers();
builder.Services
.AddAuthentication(
JwtBearerDefaults.AuthenticationScheme
)
.AddJwtBearer(


options =>
{

    options.TokenValidationParameters =

 new Microsoft.IdentityModel.Tokens
 .TokenValidationParameters
 {

     ValidateIssuer
 =
 false,

     ValidateAudience
 =
 false,

     ValidateLifetime
 =
 true,

     ValidateIssuerSigningKey
 =
 true,

     IssuerSigningKey
 =

 new
 Microsoft.IdentityModel.Tokens
 .SymmetricSecurityKey(

 System.Text.Encoding
 .UTF8
 .GetBytes(

                "thisisaverylongsecretkeyforjwtauthentication123456789"


 )

 )

 };

}
);
builder.Services.AddDbContext<AppDbContext>(
options =>
options.UseSqlServer(
builder.Configuration
.GetConnectionString(
"DefaultConnection"
)));

var app = builder.Build();
app.UseDeveloperExceptionPage();
app.UseCors("AllowReact");

//app.UseHttpsRedirection();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();
