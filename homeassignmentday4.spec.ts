import{test,chromium,firefox} from "@playwright/test"
test("Test to launch chrome browser", async () => {
   //edge broswer instance
    const edgebrowserinstance = await chromium.launch({headless:false,channel: 'msedge'})
    const edgebrowsercontext = await edgebrowserinstance.newContext ()
    const redbuspage = await edgebrowsercontext.newPage()
    await redbuspage.goto("https://www.redbus.in/")
    await redbuspage.waitForTimeout(3000)
    const redbuspagetitle = await redbuspage.title()
    console.log("The redbus page title is: " + redbuspagetitle)
    const redbuspageurl = await redbuspage.url()
    console.log("The redbus page url is: " + redbuspageurl)
    await edgebrowserinstance.close()

    //firfox broswer instance
    const firefoxbrowserinstance = await firefox.launch({headless:false})
    const firefoxbrowsercontext = await firefoxbrowserinstance.newContext()
    const filpkartpage = await firefoxbrowsercontext.newPage()
    await filpkartpage.goto("https://www.flipkart.com/")
    await filpkartpage.waitForTimeout(3000)
    const flipkartpagetitle = await filpkartpage.title()
    console.log("The flipkart page title is: " + flipkartpagetitle)
    const flipkartpageurl = await filpkartpage.url()
    console.log("The flipkart page url is: " + flipkartpageurl)
    await firefoxbrowserinstance.close()

})