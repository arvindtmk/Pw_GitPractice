import test from "@playwright/test";

test("Handle single alert", async({page}) => {

    page.once("dialog", alertType => {

        const alertType1 = alertType.type()
        console.log("The type of the alert is : " + alertType1)

        const alertMessage = alertType.message()
        console.log("The message in the alert is : " + alertMessage)
        alertType.accept()
    })

    await page.goto("https://www.leafground.com/alert.xhtml")

    await page.click("(//span[text() = 'Show'])[1]")

    await page.click("(//span[text() = 'Show'])[2]") 
    // ")

})

test.only("Handle multiple alerts", async({page}) => {

    page.on("dialog", alertType => {

        const type = alertType.type()
        console.log("The type of the alert is : " + type)

        const alertMessage = alertType.message()
        console.log("The message in the alert is : " + alertMessage)

        if(type === "confirm")
        {
            alertType.dismiss()
        }
        else if(type === "prompt")
        {
            alertType.accept("ALert Practice")
        }
        else if(type === 'alert')
        {
            alertType.accept()  
        }
        
    })

    await page.goto("https://www.leafground.com/alert.xhtml")

    await page.locator("(//span[text() = 'Show'])[1]").click()

    await page.locator("(//span[text() = 'Show'])[2]").click()

    await page.locator("(//span[text() = 'Show'])[5]").click()
    // ")

})