import React from "react";

const page = () => {
  return (
    <>
      <section class="bg-white">
        <div class="max-w-7xl mx-auto px-4 py-24">
          {/* <!-- Heading --> */}
          <div class="max-w-3xl mb-16">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900">
              About Me
            </h2>
            <p class="mt-4 text-lg text-gray-600">
              I’m a passionate web developer focused on building fast, modern,
              and conversion-driven websites for businesses and individuals.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* <!-- Image --> */}
            <div class="flex justify-center">
              <img
                className="w-full h-full rounded-md"
                src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMSEhUSExMVFhMXGBYVFxgYFxcYGRgYFxgWGBkVFhgYHSggGBolGxgXIjEhJSkrLi4uFx8zODMtNygtLi0BCgoKDg0OGxAQGy0lICUtLS8tLy0rLS0tLS01LTAtLS0vLS0tLS0tKy0tLS0tLS0tLS0tLS0tLy0tLS0tLS0tL//AABEIAKgBLAMBIgACEQEDEQH/xAAbAAACAwEBAQAAAAAAAAAAAAADBAECBQAGB//EAEEQAAIBAwMCBAMFBwMCBAcAAAECEQADIQQSMSJBBRNRYTJxgQZCUpGhFCNiscHR8DNy4UNTFaLS8SQ0RGOCkrL/xAAZAQEBAQEBAQAAAAAAAAAAAAABAgADBAX/xAAtEQACAgEEAQIDCQEBAAAAAAAAAQIRIQMSMUHwIlFhcZEEEzKBobHB0eHxQv/aAAwDAQACEQMRAD8A+RVIqKkV9I8Ze2YIqBRbJXa0rJ6YzEZz85qlxYMSDxke4B7/AJUgRU1FSKTFqmqirUkskVYVSrCkCwqaippJLCpqoq1JJNdUVNYCa6urqwF0tEgsBhYk+k8fyNUpjToWBUCSSsZjiT8v1pesY6urqisY40wbZNvdIhYETnqZuBHt+opeiz0HA7Zk5y3agQNUNWJqbQlgPcfzrFIpVTVo7VVsYrCitRU1BoKIqDUmqmgpEGurqg0CRXV1QaBONVqag0CcKmrtZYbZBG5dw91z1fLB/KovIAxAMgEifWDzWMFtKyk8giJORt+ccVR+fy7R29B/hojrBkgwTjj5HtQ3Ocz2554FIECpqKLYtbicgQCe/YTGO5rAVFEuWysTGZ7zwSP5iraq1tZkmdrMs8SFZ8x+tVunj6/zNNgVFSKqKsKoksKkVQVcDE+4/rWAmjM3SvtP86CKevpvuE9KickKemYA3BRjPGKbJaFBUiuZpP5dgOw7CoFYCxqKlqikBjTXNpBkD3M+/cERS9MWDAmSPcT6t6UBRJigxwqDUkR/nqJqs0mONH1DDIgjJ25MES0zOTGO3rNB2k8ScE8ekz+grRHTddQZQs2GCkNG8AkDpx/PihjdGWTR9Ogief6dSCec8kUE8D603a08LJmeSIHwk2Cp5zIc49vywiK8/WrahNpGQdw3Y7SSIPvj9RXIM5+dN2yYI/hY/lbvf3P+ZAUJNwP87t/n0oVW7f5781U0FJEGi27IKFiSCJxtkGNkZwB8R9TgYzNVtkw0cbc//sv9Yq1iD0yRJj2glRAA78844obEBXBSeP8AOT/SrMvVHvH6xTXiWlW2VVZLbWDntvFy6nT6CFHNFlCNQa41BrCRUUSz8SyJEiRxInie1VvLtOcSAR3wcj9KBQ7+zMRLSCoKgRMgC4ZBHupH1mcUtqz+8eQR1Nho3DJ+KABPrAptyXZoBPxsY2kY8wltpkYEmQcZip1WlHm9ZI3+c7QMqytdG336kH50IzYKT0iFPOMRycT/AM0LupMEYESeAF5/zsagxjsPoTz3IAq14YX59pI+FPfmkGCij6Xk/wC1v5VQ5/TGfRR8qLp5g+vUODMbciYwKSWF1pJdx6F8D0DXCew4zyB9KBdPH1/mac1j/v7xn718TPr5o+bc8+8d6X1iyxYCFJJAHEFjAH5dqQAA0bSzvSOdyx2zI7niotWJV2mNgUwe+5lX+s/Su05614+Jecjkcjv8q1moNqwOkgAdKz84ycf57CgDin7WjNxenkROFXAAyI557/nSzWijsp7bx2PAYfLkU2QDtie8YP6Amti8U2kwAQcxj7yxu+kxWbph0s27ggR67luZntEf+amUvbSRPJEcCIIPEQP0pZLWRRAJE8SJ7YxNQpzRtKi+bbBBKlrcickErIBXPqMZ+tDKQY9gfzj+9Ikzn/PWr6skuxPJZj85Jz75movWCpXjK7hE8Sefy9xXaw9RHoW9B95uRAj5QPlWsKLWicAc/wAsn0oS8j6UzorX7xAxO0k56e278WBkd6CCePYdo/DWAi7yPkv/APIol3KBicghAPYLVbtmGUHuE4nuqnv86u1mMTPTvgf7Zz/WtY0T4bchif8A7V4YMc2rgq93/UYyvLc7hPxZyJH/ALVFtZFx5O6XEeoa3eJbHoVH5n0o+vVAQF2z+83QrNP7y7B5MdMcHiOYoYcuhLW2drbVBiYE59O+AaY3iAZXIUcgmANPwPXB/JvSrXmDXNx6iWXkTwyDMAg4x3+VIXJn6JyT+FAOe3+DAFYoqpz9Bz9KZs7lVnWIhkJX+O3enHMFQ0445pVCNw5gROY9O44+dN6uyAu7IBH3iSci9kEwCvT+f1FBQneXaSsztlZHsW9f8zQeaa8SYm47HMtcMmMy7yY7Zml7IzWKXBNm3u/v2Esolj2GefcU4tqVJkgBA23IkgWJYyIO7dP0GYiQaNipBxkqPThrbc8jtn/miIoKgD0HBJAlbEkjmZmZxPFSzCU9X1/rW6rBhctFmCNvuSw5a0mtZIAPckD5k8983S6aWJMgKGIIWQXWSF9pj/itLXXDLtEMxcviCWJ1wJY8gwYjHv61gkJeG6c+YwXNxWhIiOHnDewrJmt7wuP35NtX6ky2Izd4Yg7Z/WKyrtmCqySuMxHIUmOeJiiy1fYuhyKM2mZ4KiRCjt6D+9Dtpw2QJgERMjbMZ9DWnYt+YJ320gIsM+0mEUbojv8AzmhsoGLUKzZmSoJx0lb2AD36cZP1qfErqzbKiIW4DiCSb18yRmDtIEe1P+HKrm6I6fLvus7jkWtSUPEQDHBjHzpnU2be/Vo6AkXnCkDaBsOtPT1EqNwXAgdPHclkt9mK1qbYYAbk5kMS+5yPkYFAuL0KY7tJnBEWgAPzz86c1CBRctSFMqANwJMOTiPSot2QVIM5CRCR8TaaZPeASMd4/FVGTtiUR+QPtkKfzoultM27apMBmMRIULLEyZgDJqliyX3QJ2puOSTA2CAO+SK2hoBasC6rEM6bWSVmLllyzyRgYjb/AOahsfmJlRN4qCeq5G2DjZqcggcAAexA+UaFmwi3b+8KGVyFQgwc3Q0DO4KI9e1L6nUbN5U7cXVJkzLft67SC8AlWAxP1JIahIt3yZVRuufiAAm4IIgEe0DuKWc2al6yHUBiQt0qrtncVF3TLMNOROK81pzLD1G0j81EZj1/zmtoOwa3baQC6qN09M3dOWIkyOBNIWDC7eSVVgB8RLnStCmZBxzEYMcmMuDJchtG55zgD34AxJmD+grvFXLOP9j9+268ZMGJ5/Lg8UG2BtmBjGQwI6R6CPqQfrTzafzVlSOm2xz3Cpq3PP3oXGBzwKbBoV0tgA7WJEyTHqq3xjsRIGYPfihNcJzAE+n07T/Wi2IHU0ruDFcCGWNSpYAcgMu2exxS9xQADOTM+ogiJ9JmkMjfhibmQEfCyN2E7rmnQgkgyIPHafeKc2KpsqRKt5RYYkh7emZgDgjvjtSGhYbsyPgyBMddjMfexOMdqYsXdq7uhlZfLBgQGC6ckxAhwI6vn8zmBq3SltLjLPULlsCSAqvb1I2n+IY9fnXmr6dRAH4ozOAWPPyFbOotjyZBfeRuhdxHl7L+5jKnpkCYMRPzrJJEsf8AdnjEXcgHtgflWiauxwXWtEgNwee2GfME+/tQdWqrdhRAi0YyeUtknqzzJ+vpVL0ycGZPwR6t8JTpb549qctInm2ywDAsgKqREDyfvCACQT3psKpgLxGy2Qc7hngf6dnEycgzP9OAVEDoRgMql5MklVtfCO2T3oBeQscjaZET8FmPfHvA9+ajTXoLZ5tuPqU4z3+X0NYqjgseYRIzcgQRjy72fXERkd6cIJvO7LuAe5uw0SxugTsWORjjj5wsz7S4YAyLgAkzldQkwCOCZyOw7HLmhvqbDzcALlWILdRhtTkwyljnsfvCfQjeA+IototJkHKzzJ/eW1HSM8n0+VLWgrsqgkAi2skcH90rGAeJn549avZO5l7LuEgngFlGeMT/AA0DSr/pmDuLxBMceURERtOTmR29MopFEgQMcjOR6fWnvEFOwESRtHsOL/c5Pc8/nSti1NxF9Snf8W3Azk099oNOtuFlCdon1B3XxtJkndgYPtUt5ouvcS8UEXCBmDcE4/7t3IgDEZ4Hfig6W2GgTBNG8TYsxeBDG42AYE3b+BOexjdmu0toAsDAMgAkwvvJ4/WszLgro7PmOloGFZkU5ON7WgSYPEx68fKCBw2wd4QDbIMi3p1kj0JByMkzVrGn2ujb1hGR2mJA3afPVM/HwZ+E/Kg2PujESoxntZncJiPpMzzQKGNVcZFFv8UXJ+YdYI9fc5q+rUeW7DBU7cCB1HW9wengCAROcGJobotxjP3LbiAQPgDmeeP4YmjXNrbk3BZS8w3F5hF15ESROdo4GSMZMhuTY09ll6VICW2dZYBiAb+qAjIPrMCvNX9CykF8MYEFciPL+IERwwj/AJrZ8U1wta1bgUNbRtTttzBAa7qBt3QTyZ4GI+dJeM6pbkQGEdycmRYHBHqp9eRU9mjfT5z55f8ACHmkuhB48oiMHC2QIjvgZ9qCWzyRx3jMCeRRUuEwxIjpUQQuVFgcg9OI6j3nvwtbPPz9/wD1Cq7L6NrW6ZWsQqjzd6GN2SAupLMFniTbyf70N7i2x2LZ3iQDLNqgCImOl7Zj3H0E992Mu4toYQhYnaJkhWO7jvgH5zUBbRXpWfu7nCIO+QAeon6mpBL3888Yk18sxZhuYmSTPrzCxT9t+gLEEQQOr8WmkgHP/SaZxgxGK0tH4eVAe/ttIQQAUAIXB3gE73+ZXE/OqSp2uigqxdQOonM9Sgx2HZRilBKSEdFe2XVa2I6bSHBwyiyzM0z95W4jg5o9/UK1tlgb5LFuBBtuNufvFu/FSt1wkKyqsgD7oKxBO8wYABB7TIqXZtg2qeCoeQkgjcJHPE5/I08A88oW1KAJxDQwjpMSdVIiMCGtZH4h34sbu5wxDGS5g5nczn2/EPTmmbFqRPUxKTgDbnIV2IhsZIPp3pe8/wAQ3AbckKdoJMSNx9BxiYxFFjVg9XeDOqgzB5II52Gd30Pah3XwJ7oiEBgAQg04PuJKNMzkcYmjDq27V2sO0ACCuDLZJOeZ4mraaySRgkZbcYwBJ498E+nMxVA2kimlyu2Injv90AZwR/StS3YYWjAO87kGWkzZ1amNxzl0Hzb50Ei3YVXuMrsQSEBVp/iMAhFmMGTjggzV72pCdTLuYhSxIKqnw9CJycGNzcYGOTr9gr3CaiyUXaG+Dei7Zhhv15mY3HFxIj/urPIrO8RuI+9goUgiNphZJXAUY4BOD71bWa1lARkhh3YlmCgdKt2UgkkxBzkAdNJkNcIBljH5SRJEckk/mY54y9zO7yE8NLMyoI/eEIZMAKHtNunsBsyfQGmHu/CsRtCSABk7NOpDfMoZPMzzmr27QW4CU2IAwJaCR5fLEffYMQNkQTtXgGbaG1vuTsJWIZR1EjdtAUjBZmYWg0nquO3amwZRfEWaQuOl0AUCCpW4CJM/9yIEHNLXyZZZDbSyg8YBvkmPckn8qZ1iqqOoVvNW4yttPQoUxjnm8RHtZGczSpVSYEBCQBu7AlUBLDjCse4ycVkLLXApUus5IJBgky7gZUiMD0FNac8E52lSBJjLacGTtwIP8qQuXpyzE5BkgkCWuMZn4smfrTJVlQEQSRbGCD8doEKcfitfSsS0UmVEyRC8yB8FmcHA+FurggHtSr3I9eIw3tH5SOK0L+CT2ORMZBHmKAGzG17i47gZpCDODJEnETgTM8cAECeQR3yZLTi+Ay3y+4mWkOM5lmF4gxxO55kcE8Zq3hpO9JaJDDknPWBge7Lz+IVa1px5YYyCT8RghYUYyMRIbGSrYytK3yCSwAjho4Yj70n4mzOBHfuazMmh/S2iTBaOpQScH/UtzIPp7TwZ4NEOmUOkpA26eMEAOBpBdLmIiVvgz3BPpMWtKXti7M7fvbuorJLbh/CNoMcSCenqC66soGS4IgjcjCBwcgchoAgiORkTkybBKbpUkw1vYApEzsChQIn0gH2qgvM7XGyWPmSCJIDpeBIwemW9Rk8dxN288gMVJIx8OcHO/kNmIOeO8VVgsdImQC9szzug5xt5gZ9MmsZCkkq/M7gTOCY8wTB9Nw7/AHqYa6HU46pkRMtLd8dh6R9abs2LNyF3QxYyt0kFMRtRkXqkjGJ4wc0rq9G9p4uKQMwZVsTyCI3Rj9eIitdiMK21RG3cSM4aYOlIBHoNj9uxFJ2AV2kjuIEZkeSe+ezCf4aNqDtK87V6g4ESGz1D881Q35IDBWHZokhYHcESRAGf0msYtpyGLyQD1wDkZDEAS3viKa1O5d0ZVvNhc7T/APODcTuwVFwEf7vnIn0ssEQqcY2sXBJnmcgmDgAmpe24YIQN0buhvuzkAfInpEf0o6NhyrsD4od20qqyxuEkAEsTcuMJPxfAViYxHpXG6VuSGO6UO4bTEeWZ3DgiCMEcVc3C7qAQWLHa0gNAnAnA4x9acNy2yFtgd4hVgJPrOAPun4STW4Rrt5MVCdqoYhTu98i0vyPwdx2PyoSdOGkdx8uxrbsaAuCQ6WyRAVn3BvRAVJmexP65pnRfZS8yBvKFwHIZW7cbTI5BBrYNvMp/CgGUXbtpWwDbRmu3OYiElQ3bbuB9q3/BPDbzXNtllQWpeT0BWGB5qqo8xue7ERyaBpfC5dFedMHMP5y4kiQFQDe0cksQB+tbdnT2URji7YRkRLjq5tXCMk2rKoLTBcyzFzzFS6Xp5YObaclhefIxn8TUOLRU3LzEh7ttnVbpyBMkFlBJO6FGJAwKBp9JeYP2RiASA1xlVIy90DYgBjODOIrRuaq0b943H0rqEUkuW2tknair147IOoQJxWX4l9qFNvybNsbZBDlAgEc7LIlVB7ySCOQDTFpxtGlGSnta/Pz9fj9Quo0iWN+5lBEE7SWfJkh/NKh2gjC4I7mKzxr7Zby7YhN0hut345C7lBIkwOnnNI3trOWdjuYySFhcidsGDzHt6TTOm07qGeJkBFjy9pdogZO3aJE4x3iqSM0krYVypzbBc5Jn4EVSc7R1BYg5iMAzNQyuxUbWcRsUMN5lpIJ2GZncQJkD1pnX+GCxatHBO9w7KyuxgmQF3cDpG4Ar1fGeKz9T4kWNxSGRGUKVHLbSSu/gDJyAI9pzWu+BSpefkNny1LnpuLtChTlExuUFmJIbkQCBM9RkpQr+oeAdzhQVWJC7WXqjDQAAwI9D2WYqumL27AaSVdoWF6VYGGDFgASyzhTMRJAo+pe3ZYi2y3HuLucKv7u2YJGzADOpzIGxZgTE1lQO+wK/u5B3HcRtULvkc7jlSp2zBGTJjb8VKnVNukzjiOkgEkjbyB+v55oe+BuDZPxZ6pMycfdIPzMHtVwesDc8SI43R92MxOcDtVGSoLpNPuICgs04iFPBae8GBJPCgE5mtPS2StsHr8ubbs1vZuALFFcTlWYki2D7uRxDPhngzgwERy7m2AGbbeYDc9pbi/8ARtiGuNImCAar4r4jCgC6xgsyuwO5yRtuat4gxACWuQFnip3dI1Z8/X5/AW0CoTdwxuhNyHpC2ys+Zcd5BPlrIUD43YGAYBLo7jW4uptQB7YRi+4JcuIwtI29Nu60nmO3GWBkEAU+NANKLe9N9wrbvX7EhOkmNJphPUzM0O4EmBV/HNG6SASzKx0zXGzv1uoG/VOGH3baAJJ4wZou8Garq/PP36PL6q4MQd22VViV/wBNehBt+hMETkUbSGQpiOTIUN02bZM9RgyTJHv8hSuuvSTBGwkBfhnbbG1ZjjH5+9To9VtVwwZx5bomem2zlZeCCBgHiCSRmrNVl0ZumDsINobmLSmGIIIGF5Prge9HvXyi2G2lQbaNyDuNu5cXcIMriR6496ECN2GLfvLQCsNztCkTE5A+GJ7imPE7BGl0twpAb9pSSWyUuA8cKRv7VmyUr6/QlvEwVTCr5abFMEljactb3RMEqxXsPfmgatAr7dxVTDIGAMIVL2i3llpJnbGYnPcCmj1O1w5MlWS4SAN0TtZQZxg0bXWk8osjxtum0EKBWNp/3lu4TGTIYTMiF7VKpOi6tWW0FwKetjbtvB6SGKbSwV49bbjKmCVY+s1K2mtOQyQy7hG44ZVmQekHB3KCCCpgzNB0LszhgC9xiWAIBDXPvoREEOvz4FaHjF1AlktbJUofKuS03LOdoMRNyy0rPcQDwK1Ba3JfwUtMfN8y0UtcEhNwVGMbXRz8CMxhSxhSdjdPLFrTi6jvZ2JcUk3Ffcji2vT5iAs4VViWUdSHglMDM07rbJt3Sp5ZGHWm6AQGIPVZfho7iexq4HnqAsO5UKCwiCJ22mdgB5qqvS85XpzxVE0BuWSoYALExG7du2/hKkgkgzIHAMHkV2tsXBiAyrkMPLbpaM7hyoOM/CcdJxV7dxSXHlC4fKWNty4qrthmLK2XB+8mO5EU3rrlxTGoB8u5bW4N4xchSEa06jdngXMmID0JvsppJ4yZSsHIHThZJ6wOnM94kR2AGcDmmF1t1Ol23LxtZiQPTCPwRjng4oWntW2ZZ3BCIc2xuKgyu5t5gMSJiQDOCDRYFqFuQ1tiWEASYIALZ3WjEyIkYkMKzGy2nNuVKf6hJAQAKnyuM7yRBInHruJmpv6VSdzI1mJB5ZN4joAG4oSZhW5Gd0UrrnRHm1u2wCrMeofVcEx3xzwKL4frBbt3F2+Yh2meNpwSMiQTESDGODU20NXkGRdtAGCAYYSpAMCJIbB75jJmgG9hekhSScFgN3qJJyMe9bGnYvcuX1bagjet/qImIlisNnMrD+gpW9p7d66yjZbI5IcujMT/ANMxIU8iZ5yaxr5FrILELvDEAwApYyMQJAwRmJI+uKuNRbFtUUObk53mUQ/wqBknghgYofiOgaySJDKOSODuGOk/zGPep02vHTvUsijaVJMEHOTzzGK1lVRqXi1lj+0bUBWQLZttg44XchmBkiR9KFd1q3GLkrk4AtboBzBKbQTk9qWt6lUIa01xW27wZBKN3UHAKERiPzrtP4quTcsW3Ykkt1W+f4bbKv5AU8ZOVOSz59fP3fpvtB48gc3TrLt27G1baf6aj0ZvhA9QoM15bWeO3b2GZtuQEViBBMxPJE9qUsaB2AIUx3jJj1inNTojbIvW1uLbWIZ4DbvUD0+lCzmKFRUKhqNv5/1jL+r9zPRAzAHpGAfn+kVv2PArkAWmtvbu9DuNnTGTLPBRZxuwDGJpv7Oa7TIu+/uLhiRyN0jksRCj3GatpPtzdtI1mzas7pYW7hWTbUknoB5fPxmTUzSqi4Tm5NpY4X9/LopbsILDrqSUuL0qhhm6BhgmCAfUkL/C1UueNW9Oi/s/lXbg+Jjb6Q/O9Ub4yOxfpB4Wsbxs3S5N8FHIDbTJmfvEkmT86nwfwq/rbq2LFvc3oMKo7szHAFXJprk5w0mpJv6dX9M+ewvrdUzXTd813uNDNcbDF+eZJwYg+3aiavRsipcuMpa6CwUOGfJ+K4OVnPOTWjrPBRbRrOwvqRcKF1cFOnlUA+L3J96zGLKCDt6QRkZUk5IPdsc01ktO03XdX5/gxrAqMFfzDtVdi3I6TIJ3p2X+Hk9zRNRrXvNcZruX2lg4AUi2OkQBAAOFQDGKBcAuKLmd6x5kD7vG8sxJZzU3riWnf9yCGQhBcMlNwEXDtwzcxPE0Or4GCe1W6YH9o6VUk7SdxA5BwC3u0TE8SfWntbrkvOoWyy6a2yqiKc7SZYFo6rz8z+QgVn6Cz5txLZdUBPxtgKDyWPetc+IeXYex+0b7dq6TYtqCk3D/APU71E9PYE/KK0r5CLV7fzALfspeG9HFncd1oFvMtoC3/wAPueOcbj6E0V/FVaCiqrFxeK7QQCjRZsWe+wA5B5NY83Gbf1M7MTJlmZuSTOSe9bv2ZGmHm3tTcUGwha1byty9eadoDD8JE1rXZmnyrL6/WE3Wa9cK6pCbzsTDPqWKhAGCkILYjmB0ninftor2has2rq3LekUB71t5D6nUS91t0yx7SOAK8a9wsSxJLEkknkk5JNaBtpYeyWKahCq3Gtq7KATP7t2XIYe1a6M4JiVxhiOAAOAP5fWr2c43bZKj+GJyzfLB4NBJpzTX3ti009IueYAcruSOojv6UrJpYRs6codu+7auN/4hbDEKNz2wM3ATDeWfSAMis3xC8QWRWcol+8EUj92u4/dnAYwJHsKFo7wbUpcdN6m8rMoEB5cEp9ePrRPGbq+beCbra+czLZ7KJMd4kDHyp3dUc46dO7/Ir4d8SjYIbfaLNG2XBjJEBhIM05auuyBVYgXl8i611R5e60d6BLnYwFzzmsmJDktwQYON08mK1/C7LaixqbattW2P2lbZYBSV6WgMCS20nE9qLrouStW2lXn9fmZ3hwLNsBhjlDmQ65G2DAJiJPrWjqdQ/wCz25cmyxe7bASAl4wt20TyAVg4MZBisNz7gznHY/3rf8Os2XDi4ptW7qE2bjEsFv2+RM8NkGfUUfGypvauPoZmrcsqmOgTs+JoyD5O49hMx7k96Y8GJuNs+LpA8lQQ18Bp8tCqk+Z3Bicc0LT3bpteUX22WuboJO1LoEbyPWMfWl7t9wdwYh9247Rt2sOGUjg/KqzWSGlwvP3PSeJaS0NIrkIt9lw0+Yt9Nx+9za1ds4ZcAisW1qWWz5bG2yYe2G6yhLZa3GFM/EpwfStmzpv2uydSm8eTD6m1aJkGIGrRWJkkjqj0q1vTW9S4v6i3tZgu+1aTY1220gaiwqghnWJYfpQn0T/5cmnj4e309jO8T+Bm8xFUvCrbS4qujZZrZiAgb/pGIPFLadyu67FowMK8NvVsGA07wPmGWRFH8U+z1y28W28yw0tZufCrj2nAcdx7VGo0t24iau5ZC2idm9VCIzJiIXh/nExQmk6byV+OKlFel+f4/YBp9BcYkCGmWKrLyoE7ljkDjBkelJI7FgUJkEsP4eM+/A7U/qWRRdQX7n3XQFNu5u4bujfxDmh2/DWFnzJWCQpmJWeJUiRPqKpVJWjNvTbUqu686f5f4LnWuC+1ipcFX2GFdTMgqMEe3HtT/hOr8y7a8912W4AZ4wAcIW2np+YP0rMe2VOQJU5zz+VUuIQQYIByv/vUvBdbsrrvmjcOj828W06oxFwkINzGZ3QEUk7PcE/MUK5aRr7G8pthy24BwdrHMguDIn1M+9ZWm1dy3cF1HZbincGUkMD6yM1teIeKXLzW795hcLkBwyrDRjc22JMd+aG1WTJT3YePlwZP7KZcISUUwzD0J5ic0ubhUkCIB9BXt7nhChns2dTpouLvQSdpH4CTMEV5Z28s7XtgsOTAP6jmlJPKDdJXFq64LaPxdrF0OgB28A8VXxHxu7qLvm3DuIIIX7oj2rMrS0GmTbvc9uO31obZWyN57K+Ja65fO9xCjAgQBQrhVCDbacZJ7Gou3y0ovw9qhdP61lIFp7V8F9CGdrjSzMxPcyT8vlWh4deuWlZbd5rZfpYAxI9zzT/2f8LF2YaGHGJJ/sKx72jY3WT0Jkn0q9qXxOa1N0mk6oNp5S4EtljiMGPnHpTet01tEAne33j+EfhHvWgLentqisCPVp/KT2rzOtcb2CElJxPf3qY6iknho6T0XGaakn8vc39LrdLasG5AuXspbtkYUH77ep96yPCtBc1V23YtLNxjH92Y9gKQAmnfDPErumueZaba8ET7Gi3QKNNv42em+2OmTw9P/D1Nu7cO17t0DqB7J3j8+K8fbAJE8d/lXX7zOxdyWZiSxPJJ7mqA1ldKx2xV7VV5Grd0pcDWiwg9B70u8yZ570V9T1AgRAigEzk0tK7QpyqmN+FaYXLqqWVRzLcYzmia26rG4xK7y0AKIEDuKaX7OudKNVuXaSAF7wTE0j4gpXahjA7VEZ5ef+lzhhOs+99fIUozfdBMACgUUWi3wiYqrona26RofZzXC1qtO7NCJdRziYgjO3vT32z8QW/rNVdtENbuOrSV2nCgYH0rE8P07XLqW0+NmAWeJ96e8a8Puae69u6V3QDIyCDxFKav4kOLu+v0F7cux8x9kryRMwMChaYLuXcxUEwxiYB9B3o4tr+7Zm3A4I9KXvW+ttowDIn0rPGEKd+pspeQBmCmQCYMRI7GKPpr4CkMWBHVbjgOO5FG8Tu+YVu+UFUgDHc+tZ1bgE9yvg0PFPEfNdnC7d4XeJmWHLe1aCXUbTeajW7dxB5V1clrytH7yD3H9KxdNsE7wYjEetUcrtEDq70W2/kVsSjXN+ZNXwLxZtFqFv2pYAxBwtxD8SN6gj+lams+0tk3neyj2UBL2AD/AKLn4lH8BM9PvXn9I28eWf8A8fnS+ptMrEMINVSXqRDSl6H/ANPVeHeInUMy3gRpid720Pwuf+qo7ZyQPek/tN4bqbI3Eu2luEMjjCMexIGA8d+9X0H2l22raC2vmWzhvxDuD/natzRfbz9xdsai0Llh52rg7SeRntOfalxW1V0edT1Y6kpOOH0qpv3owbGsfXtYs3Ft7khfNIiVHCuR/Og+MtZS/dtMhgQqw+6CPQ91pbw7WLbDlTBM4Ocdq2/CvF9MukuWL1lXe4SyviQT78gg965rfF4So9U1pySdvdbvn5imn+y8ILl64qCNwEzuX29DWRfsjq8ssyr8PsK0fGfDLy2kYo3ljhpkD5+ld9m1tu5t3X2yMZifl71aiuH9UcXqOCeora9vYxEJJJ59aNqLXcYEcTRvEtJ5d020O4HgjE/Ok9RZdTDAj0/4obS9L5O0U5R3rgnSMA6luAQTX1AeH6TVKt3dbEqBwDx9a+XJ1dNHNqMbqnY27TGTi1tkhGpmorQ0Oh3/APNMU3wMpKKtk+CsvmAMJB5rX8ftW5GwAHuBwP8AmlLOg8tp7Vp6ewjMC46R29fnWnHYt7DSn97LZHj3Mjwwskuvy55pnUeLoWDFRI7AcR60fxq8luAkSe3pXmrpk1zhJy9dHbW04x9F2aviviYuiBx3PqayVFdbFHSK63uZ54wUI0ili7tM1F65uJNVukTiqzQ30VXZIE4FE8kzBxVLTwQaNqHbBiK1rsal0BdYMVyISYHNUJmnNFZPxTWSthJ0h3wpJby7rkIMhZxNIeIwLjBTIBgUPU3SW+WKDWeHS4FK0n2WTmrreZSYPNDUxTCWgRNFXgd23ITTplShIeQQR2NO6m1ca4TdbcxAyf5Vk6a9sYMO1M6rxJmafaKV+KzP8Lj2ARtrieA2fzpvxLUW2YFMYgxxWczTmpQ5o7NmqNzw/wAMe/ZJD4WYB9qxCK0fD/EGthlUkA+lI3lye3ehRlltmcouklX8kLnvV9JcCtJEigGi2Fk5qk8ktYHdTpLtuL3lsqTIMYmgazWm4wZoxXqNR9ofO0/kBMwFPpjvXkL1sqYNEZTp2qGUIJqnbojdma9Re1Onv2UULDiOOZ7/ADFeXtrJimrFzyXDciqjOnXuRqaLklNdGh4h4eixAzGR6+4rHMBvaa9Jddbqg8YxWCwG4gjNV93sildgtf72TdV8Eer8N+048sWLkFYgE/yNY2s8JDXJtnpOY9PlWNcXOK3fAtNedhgx6/3olJbWGloVqqSfPKM3Wad7Lht0+h/oa1b3iKPahgN0cR+oNO/aPwO5GRDevY15S4jr0kERXm0WppSeWfQ+0Rem3GGIslLsE0JmJPembCCM0J3E13yeWl0O29APpWt4LoobgmeBTlrwo8Dn9KNo0NtyZ4q46kOuTz6+lq010V8f0zIoaIjsK83+2E/P+Vej8d8SGwgmWPb0rxxuUS9X4jfZr04UimomZNDq9x5o+gsyZIxUM9CV8grK+tdfrR1oG0mskmspYFxpnV1SiyYFOPoIHOalySKjBy4E0MGaLdvSIrqAaXFApNYJFbtq6q24EcfrWTpdG9z4RiqX7bLgzXSMnHJxnFTdWDcySarNdXVzs6k0cK0UvR/OxSgkRpkloNF1lkASKWEjNS90nmm1VA07spUzUV1TZQ1ZEGa7U3J4oYvU0EEUueKRowt2xGrTXFKpRZmjR8FugXQG4PNbv2h0KMm5RDLx7ivKWxmvVeCWTeXLTGDXfTytrPD9pWyS1L4PKKYqxYtzW19o/BvJO9cqf0rDVq5SjTyerT1VqQuPA5otSUMTg/pXt/BvsxbvEFm6okV88Jr03g/2kdVCH4h8LVz1IymtqZ0i1DNGz9oPBrVsblUB1OY7j5VHhXj9qznlSII7j6VF1H1Ay3V/OvK+K6eCezDmq0I7dPY3Zy11v1FKqPR+K/ahH6JkdjXnNbfDmsqn/DbcnNGnpJSwd9TWeymDNlvpSzqZr0eo00L7VltonbKqSK7z06PNp6u49tovFECjEkj/ACaU1+rVZjk9q6urjpwW6y9XUeyjy3ieoHA5rMrq6qk7Y6cUkangPhpvOPwg5r0Xifhvlie1dXVEkcFry++2dHjb90secdqHXV1J6wlh9pmnbmuEe9dXUNJlRm48GcWqK6upIPUeC31FsLie9Zn2gvKzjb2GaiurtJ+g8unpparZl11dXVwPUF01kuwUd61rngxUT7V1dXWEU1Z4/tGtKE1FCIWcUK7YgTXV1LSaO6bTF66urq4HYc0WnDCTRdTb2gRU11aL9RTS2iVy5Qq6upfJBKtFavg3i5st/Cea6uq02uCZwjNVIb8a8YFxdo4rz9dXVpStk6WnHTjUTqlGgg+lTXVJ0Pc/ZfXi6Av36a+1HgW9N4+IV1dXkk3DUweq90MnzoimdFqdhzxXV1exOsnkkk8M018QEiTivZeG3k8sZX9K6urak2yIaajwf//Z"
                alt="About image"
                class="rounded-xl shadow-lg"
              />
            </div>

            {/* <!-- Content --> */}
            <div>
              <h3 class="text-2xl font-semibold text-gray-900">Who I Am</h3>

              <p class="mt-4 text-gray-600 leading-relaxed">
                I specialize in creating responsive, SEO-friendly websites using
                Tailwind CSS, WordPress, and modern frontend tools. With over 2+
                years of experience, I’ve helped startups, small businesses, and
                entrepreneurs build strong online presence.
              </p>

              <p class="mt-4 text-gray-600 leading-relaxed">
                My approach is simple: understand your business goals, design
                with purpose, and deliver solutions that are fast, secure, and
                easy to maintain.
              </p>

              {/* <!-- Skills --> */}
              <div class="mt-6">
                <h4 class="text-lg font-semibold text-gray-900 mb-3">
                  Skills & Tools
                </h4>
                <div class="flex flex-wrap gap-3">
                  <span class="px-4 py-1 bg-gray-100 rounded-full text-sm">
                    HTML
                  </span>
                  <span class="px-4 py-1 bg-gray-100 rounded-full text-sm">
                    CSS
                  </span>
                  <span class="px-4 py-1 bg-gray-100 rounded-full text-sm">
                    Tailwind CSS
                  </span>
                  <span class="px-4 py-1 bg-gray-100 rounded-full text-sm">
                    JavaScript
                  </span>
                  <span class="px-4 py-1 bg-gray-100 rounded-full text-sm">
                    WordPress
                  </span>
                  <span class="px-4 py-1 bg-gray-100 rounded-full text-sm">
                    Elementor
                  </span>
                  <span class="px-4 py-1 bg-gray-100 rounded-full text-sm">
                    Next.js
                  </span>
                </div>
              </div>

              {/* <!-- CTA --> */}
              <div class="mt-8">
                <a
                  href="#contact"
                  class="inline-block px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
                >
                  Let’s Work Together
                </a>
              </div>
            </div>
          </div>

          {/* <!-- Values / Highlights --> */}
          <div class="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div class="p-6 border rounded-lg">
              <h4 class="text-xl font-semibold text-gray-900">Quality First</h4>
              <p class="mt-3 text-gray-600">
                Clean code, modern design, and best practices in every project.
              </p>
            </div>
            <div class="p-6 border rounded-lg">
              <h4 class="text-xl font-semibold text-gray-900">
                Client Focused
              </h4>
              <p class="mt-3 text-gray-600">
                Your goals matter. I work closely to ensure real results.
              </p>
            </div>
            <div class="p-6 border rounded-lg">
              <h4 class="text-xl font-semibold text-gray-900">
                On-Time Delivery
              </h4>
              <p class="mt-3 text-gray-600">
                Clear communication and timely project completion.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default page;
