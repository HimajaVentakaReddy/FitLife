
// ==========================================
// FITLIFE ADMIN DASHBOARD
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // GET DATA FROM LOCAL STORAGE
    function getData(key) {
        try {
            return JSON.parse(localStorage.getItem(key)) || [];
        } catch {
            return [];
        }
    }

    const members = getData("fitlifeMembers");
    const trainers = getData("fitlifeTrainers");
    const memberships = getData("fitlifeMemberships");
    const payments = getData("fitlifePayments");
    const attendance = getData("fitlifeAttendance");

    const today = new Date();
    const todayString = today.toISOString().split("T")[0];

    function money(amount) {
        return "₹" + Number(amount || 0).toLocaleString("en-IN");
    }

    // CURRENT DATE
    const currentDate = document.getElementById("currentDate");

    if (currentDate) {
        currentDate.textContent = today.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    }

    // MOBILE SIDEBAR
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");

    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });

        document.querySelectorAll(".side-link").forEach(function (link) {
            link.addEventListener("click", function () {
                sidebar.classList.remove("open");
            });
        });
    }

    // MEMBERSHIP STATUS
    const activeMemberships = memberships.filter(function (item) {
        return item.status === "Active";
    });

    // MONTHLY REVENUE
    const monthlyRevenue = payments.filter(function (payment) {
        if (payment.status !== "Paid" || !payment.date) return false;

        const date = new Date(payment.date + "T00:00:00");

        return date.getMonth() === today.getMonth() &&
               date.getFullYear() === today.getFullYear();
    }).reduce(function (total, payment) {
        return total + Number(payment.amount || 0);
    }, 0);

    // DASHBOARD STATISTICS
    const stats = document.querySelectorAll(".stat-card h2");

    if (stats.length >= 4) {
        stats[0].textContent = members.length;
        stats[1].textContent = activeMemberships.length;
        stats[2].textContent = trainers.length;
        stats[3].textContent = money(monthlyRevenue);
    }

    // REVENUE DISPLAY
    const revenueTotal = document.querySelector(".revenue-total");

    if (revenueTotal) {
        revenueTotal.innerHTML =
            money(monthlyRevenue) +
            "<span>Paid revenue this month</span>";
    }

    // REVENUE CHART - LAST 7 MONTHS
    const chart = document.querySelector(".bar-chart");

    if (chart) {
        const monthNames = [
            "Jan", "Feb", "Mar", "Apr",
            "May", "Jun", "Jul", "Aug",
            "Sep", "Oct", "Nov", "Dec"
        ];

        const results = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date(
                today.getFullYear(),
                today.getMonth() - i,
                1
            );

            const total = payments
                .filter(function (payment) {
                    if (payment.status !== "Paid" || !payment.date) {
                        return false;
                    }

                    const paymentDate =
                        new Date(payment.date + "T00:00:00");

                    return paymentDate.getMonth() === date.getMonth() &&
                           paymentDate.getFullYear() === date.getFullYear();
                })
                .reduce(function (sum, payment) {
                    return sum + Number(payment.amount || 0);
                }, 0);

            results.push({
                month: monthNames[date.getMonth()],
                amount: total
            });
        }

        const maximum = Math.max(
            ...results.map(item => item.amount),
            1
        );

        chart.innerHTML = results.map(function (item) {
            const height = item.amount === 0
                ? 3
                : Math.max(5, item.amount / maximum * 100);

            return `
                <div class="bar-item">
                    <div class="bar" style="height:${height}%"
                         title="${money(item.amount)}"></div>
                    <span>${item.month}</span>
                </div>
            `;
        }).join("");
    }

    // TODAY'S ATTENDANCE
    const todayAttendance = attendance.filter(function (item) {
        return item.date === todayString &&
               (item.status === "Present" || item.status === "Late");
    }).length;

    const attendanceNumber =
        document.querySelector(".attendance-number");

    if (attendanceNumber) {
        attendanceNumber.innerHTML =
            todayAttendance + "<span>Today's check-ins</span>";
    }

    // RECENT MEMBERS
    const memberTable = document.querySelector(
        ".tables-grid .table-card table tbody"
    );

    if (memberTable) {
        const recentMembers = members.slice(-4).reverse();

        if (recentMembers.length === 0) {
            memberTable.innerHTML =
                '<tr><td colspan="3">No members added yet.</td></tr>';
        } else {
            memberTable.innerHTML = recentMembers.map(function (member) {
                return `
                    <tr>
                        <td>
                            <strong>${member.name || "Member"}</strong>
                            <small>${member.email || ""}</small>
                        </td>
                        <td>${member.plan || "—"}</td>
                        <td>
                            <span class="status active-status">
                                ${member.status || "Active"}
                            </span>
                        </td>
                    </tr>
                `;
            }).join("");
        }
    }

    // RECENT PAYMENTS
    const paymentList = document.querySelector(".payment-list");

    if (paymentList) {
        const recentPayments = payments.slice(-4).reverse();

        if (recentPayments.length === 0) {
            paymentList.innerHTML = "<p>No payments recorded yet.</p>";
        } else {
            paymentList.innerHTML = recentPayments.map(function (payment) {
                const name = payment.member || "Member";
                const initials = name.split(" ")
                    .map(word => word[0])
                    .join("")
                    .substring(0, 2)
                    .toUpperCase();

                return `
                    <div class="payment-item">
                        <div class="payment-avatar">${initials}</div>

                        <div class="payment-details">
                            <strong>${name}</strong>
                            <small>${payment.plan || "Membership"}</small>
                        </div>

                        <div class="payment-amount">
                            <strong>${money(payment.amount)}</strong>
                            <span>${payment.status || "Pending"}</span>
                        </div>
                    </div>
                `;
            }).join("");
        }
    }

    console.log("FitLife Dashboard Connected Successfully!");
});
